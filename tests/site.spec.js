import { test, expect } from '@playwright/test'

test('startup and shared contact details', async ({ page }) => {
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('console', message => {
    if (/hydrat/i.test(message.text())) errors.push(message.text())
  })
  // Simulate visiting a static build in a later year.
  await page.clock.setFixedTime(new Date('2035-01-02T12:00:00Z'))
  await page.goto('/')
  await expect(page.locator('.footer-copy')).toContainText('2035')
  const business = await page.locator('script[type="application/ld+json"]').evaluate(el => JSON.parse(el.textContent))
  await expect(page.locator(`.bento-grid a[href="tel:${business.telephone}"]`)).toHaveCount(2)
  await page.locator('.hero .cta').click()
  await expect(page.locator('form')).toHaveAttribute('action', 'https://formsubmit.co/' + business.email)
  expect(errors).toEqual([])
})

test('short screens allow scrolling to submit and restore focus on close', async ({ page }) => {
  await page.setViewportSize({ width: 568, height: 320 })
  await page.goto('/')
  const trigger = page.locator('.hero .cta')
  await trigger.click()
  const submit = page.locator('button[type=submit]')
  await submit.scrollIntoViewIfNeeded()
  await expect(submit).toBeInViewport({ ratio: 1 })
  await expect(page.locator('body')).toHaveCSS('overflow', 'hidden')
  await submit.focus()
  await page.keyboard.press('Tab')
  await expect(page.locator('.modal-close')).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(trigger).toBeFocused()
  await expect(page.locator('body')).not.toHaveCSS('overflow', 'hidden')
})

test('failed contact download leaves other dialogs usable', async ({ page }) => {
  await page.goto('/')
  let release
  const gate = new Promise(resolve => { release = resolve })
  await page.route(/\/ContactModal[.-]/, async route => {
    await gate
    await route.abort()
  })
  await page.locator('.hero .cta').click()
  const dialog = page.getByRole('dialog')
  await expect(dialog).toContainText('Wird geladen')
  release()
  await expect(dialog).toContainText('Seite neu laden')
  await page.keyboard.press('Escape')
  for (const selector of ['.about-map-button', '.footer-links button:first-child', '.footer-links button:last-child']) {
    await page.locator(selector).click()
    await expect(page.locator('.map-modal-image, .legal-section').first()).toBeVisible()
    await expect(dialog).toHaveCount(1)
    await page.locator('.modal-close').click()
    await expect(dialog).toHaveCount(0)
  }
})

test('keyboard users can read and leave the AGB on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('/')
  const trigger = page.getByRole('button', { name: 'AGB', exact: true })
  await trigger.click()
  const terms = page.locator('.modal-body.legal')
  await expect(terms).toBeVisible()
  await page.keyboard.press('Tab')
  await expect(terms).toBeFocused()
  await page.keyboard.press('PageDown')
  await expect.poll(() => terms.evaluate(el => el.scrollTop)).toBeGreaterThan(0)
  await page.keyboard.press('Tab')
  await expect(page.locator('.modal-close')).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(trigger).toBeFocused()
})

test('combined pricing, subscription enquiry and four mobile gallery photos', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('/')
  await expect(page.locator('#pakete #abo tbody tr')).toHaveCount(5)
  await page.locator('#abo .cta').click()
  await expect(page.locator('input[name="_subject"]')).toHaveValue(/Abo/)
  await page.keyboard.press('Escape')
  await expect(page.locator('.gallery img')).toHaveCount(4)
  await expect(page.locator('.gallery img:visible')).toHaveCount(4)
  await expect(page.locator('.gallery details')).toHaveCount(0)
})
