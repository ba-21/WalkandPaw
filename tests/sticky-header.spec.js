import { test, expect } from '@playwright/test'

for (const width of [320, 375, 801, 1366, 2560]) {
  test(`compact navigation at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 768 })
    await page.emulateMedia({ reducedMotion: width === 1366 ? 'no-preference' : 'reduce' })
    await page.goto('/')
    const bar = page.locator('.sticky-header')
    const hero = page.locator('.hero')
    await expect(bar).toBeHidden()
    await page.evaluate(() => document.fonts.ready)
    const header = await hero.boundingBox()
    const bottom = header.y + header.height
    await page.evaluate(y => window.scrollTo({ top: y, behavior: 'instant' }), bottom - 30)
    await expect(hero).toBeInViewport()
    await expect(bar).toBeHidden()
    await page.evaluate(y => window.scrollTo({ top: y, behavior: 'instant' }), bottom + 40)
    await expect(bar).toBeInViewport({ ratio: 1 })
    expect(await bar.evaluate(node => node.scrollWidth <= node.clientWidth)).toBe(true)
    const contact = bar.getByRole('button', { name: 'Kontakt' })
    await contact.click()
    await expect(page.locator('.modal-form')).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(contact).toBeFocused()

    if (width <= 800) {
      await expect(bar.locator('nav')).toBeHidden()
      await expect(bar.locator('.sticky-phone')).toBeVisible()
      const phone = await hero.locator('.hero-phone').getAttribute('href')
      await expect(bar.locator('.sticky-phone')).toHaveAttribute('href', phone)
    } else {
      await expect(bar.locator('.sticky-phone')).toBeHidden()
      for (const id of ['pakete', 'kundenstimmen', 'leistungen']) {
        await bar.locator(`a[href="#${id}"]`).click()
        await expect(page.locator(`#${id} h2`)).toBeInViewport({ ratio: 1 })
        await expect.poll(async () => (await page.locator(`#${id}`).boundingBox()).y).toBeGreaterThanOrEqual(76)
      }
      await expect.poll(async () => Math.abs((await page.locator('#leistungen').boundingBox()).y - 88)).toBeLessThan(2)
      await expect(hero).not.toBeInViewport()
      await expect(bar).toBeInViewport({ ratio: 1 })
    }

    await bar.locator('.sticky-brand').click()
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0)
    await expect(bar).toBeHidden()
  })
}
