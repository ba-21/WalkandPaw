import { test, expect } from '@playwright/test'

const home = 'https://www.walkandpaw.de/'
const service = 'Hundeausführservice in Magdeburg'

// In preview, verify the HTML a crawler receives without running React.
test.use({ javaScriptEnabled: process.env.TEST_PREVIEW !== '1' })

test('homepage identifies the service and shares valid local images', async ({ page, request }) => {
  await page.goto('/')
  await expect(page.locator('html')).toHaveAttribute('lang', 'de')
  await expect(page).toHaveTitle(new RegExp(service))
  await expect(page.locator('h1')).toHaveCount(1)
  await expect(page.locator('h1')).toContainText(service)
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', home)
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /Magdeburg/)
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow')
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', home)

  const business = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent())
  expect(business['@type']).toBe('LocalBusiness')
  expect(business.url).toBe(home)
  expect(business.address.addressLocality).toBe('Magdeburg')
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', business.image)
  await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute('content', business.image)
  for (const asset of [business.image, business.logo]) {
    expect(asset).toMatch(/^https:\/\/www\.walkandpaw\.de\/assets\//)
    const response = await request.get(new URL(asset).pathname)
    expect(response.ok()).toBe(true)
    expect(response.headers()['content-type']).toMatch(/^image\//)
  }
})

test('robots.txt points to the sitemap containing the canonical homepage', async ({ request }) => {
  const robots = await request.get('/robots.txt')
  expect((await robots.text()).split(/\r?\n/)).toContain(`Sitemap: ${home}sitemap.xml`)
  const sitemap = await request.get('/sitemap.xml')
  expect(await sitemap.text()).toContain(`<loc>${home}</loc>`)
})

test('booking conditions and subscription rates are present in the homepage', async ({ page }) => {
  await page.goto('/')
  const packages = page.locator('#pakete')
  for (const text of ['35 €', '40 €', '48 Stunden', '60 Minuten', '0,40 €']) {
    await expect(packages).toContainText(text)
  }
  const rows = page.locator('#pakete #abo tbody tr')
  await expect(rows).toHaveCount(5)
  for (const [index, price] of [132, 252, 378, 472, 590].entries()) {
    const frequency = index + 1
    await expect(rows.nth(index).locator('th, td')).toHaveText([
      `${frequency}×`, `${price} €`, String(frequency * 6),
    ])
  }
  await expect(packages).toContainText('20 %')
  await expect(page.locator('#kundenstimmen .review')).toHaveCount(4)
  await expect(page.locator('.hero a[href="#kundenstimmen"]')).toHaveCount(1)
})
