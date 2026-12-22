import { test, expect } from '@playwright/test'

const screens = [
  [320, 568, 288],
  [360, 800, 328],
  [375, 812, 343],
  [390, 844, 358],
  [430, 932, 398],
  [768, 1024, 728],
  [1366, 768, 1200],
  [1600, 900, 1200],
  [1920, 1080, 1440],
  [2240, 1260, 1680],
  [2560, 1440, 1680],
  [3440, 1440, 1680],
  [3840, 2160, 1680],
]

test.use({ reducedMotion: 'reduce' })

for (const [width, height, gridWidth] of screens) {
  test(`layout at ${width} × ${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height })
    await page.goto('/')
    await page.locator('.footer-copy').waitFor()
    await page.evaluate(async () => {
      await document.fonts.ready
      await Promise.all(Array.from(document.images, img => {
        img.loading = 'eager'
        return img.decode()
      }))
    })
    const grid = await page.locator('.bento-grid').boundingBox()
    expect(grid.width).toBeCloseTo(gridWidth, 0)
    expect(grid.x).toBeCloseTo((width - gridWidth) / 2, 0)
    const containers = 'html, .card, .package, .review, .copy, .about-text, .hero-phone-row'
    const overflow = await page.locator(containers).evaluateAll(nodes =>
      nodes.filter(node => node.scrollWidth > node.clientWidth + 1).map(node => node.className || node.tagName)
    )
    expect(overflow).toEqual([])
    if (width <= 640) {
      const group = page.locator('.gallery-item.narrow img')
      await expect(group).toHaveCSS('object-fit', 'contain')
      const photo = await group.boundingBox()
      expect(photo.width / photo.height).toBeCloseTo(448 / 435, 2)
      expect(photo.width).toBeGreaterThanOrEqual(Math.min(width - 80, 446))
      const lines = await page.locator('.hero-phone').evaluate(link => {
        const range = document.createRange()
        range.selectNodeContents(link.lastChild)
        return range.getClientRects().length
      })
      expect(lines).toBe(1)
      for (const [container, selector] of [
        ['.hero', '.hero-phone-row'],
        ['.about', '.about-text .title'],
        ['.about', '.about-map'],
      ]) {
        const bounds = await page.locator(container).boundingBox()
        const child = await page.locator(selector).boundingBox()
        expect(child.x + child.width).toBeLessThanOrEqual(bounds.x + bounds.width + 1)
      }
    }
    if (width >= 1600) {
      const bodySize = 16 + (gridWidth - 1200) / 240
      await expect(page.locator('.copy').first()).toHaveCSS('font-size', `${bodySize}px`)
      const portrait = await page.locator('.about-image').boundingBox()
      expect(portrait.height).toBeCloseTo(portrait.width, 0)
      const photo = await page.locator('.gallery-item.tall img').first().boundingBox()
      expect(photo.width / photo.height).toBeCloseTo(0.85, 1)
    }
  })
}
