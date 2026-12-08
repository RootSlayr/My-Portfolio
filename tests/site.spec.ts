import { test, expect } from '@playwright/test'

test('homepage presents the ACHIDA identity', async ({ page }) => {
  await page.goto('/')
  await expect(page).toHaveTitle(/ACHIDA/)
  await expect(page.getByRole('heading', { level: 1, name: 'Anirudh Chidambaram' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Trace the harness' })).toHaveAttribute('href', '#signal')
})

test('every route renders', async ({ page }) => {
  for (const route of ['/about', '/projects', '/writing', '/lab']) {
    await page.goto(route)
    await expect(page.locator('main')).toBeVisible()
  }
})

test('each project has its own story page', async ({ page }) => {
  await page.goto('/projects')
  const cards = page.locator('.conn a')
  await expect(cards).toHaveCount(7)
  await page.goto('/projects/contextiq/')
  await expect(page.getByRole('heading', { level: 1, name: 'ContextIQ' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Flow' })).toHaveCount(0)
  await expect(page.getByText(/ChromaDB|bge-base|Gemma|Lambda|Reverse HyDE/)).toHaveCount(0)
  await page.goto('/projects/pixtag/')
  await expect(page.getByRole('heading', { name: 'Flow' })).toBeVisible()
})

test('primary navigation marks the current page', async ({ page }) => {
  await page.goto('/about/')
  await expect(page.getByRole('link', { name: 'About', exact: true })).toHaveAttribute('aria-current', 'page')
})

test('keyboard navigation exposes a visible skip link', async ({ page }) => {
  await page.goto('/')
  await page.keyboard.press('Tab')
  const skipLink = page.getByRole('link', { name: 'Skip to content' })
  await expect(skipLink).toBeFocused()
  await expect(skipLink).toBeVisible()
})

test('no fake links', async ({ page }) => {
  await page.goto('/projects')
  await expect(page.locator('a[href="#"]')).toHaveCount(0)
})

test('content is visible without scrolling animation state', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await expect(page.getByRole('heading', { name: 'The layers' })).toBeVisible()
})

test('key layouts do not overflow at supported widths', async ({ page }) => {
  for (const route of ['/', '/projects/contextiq/', '/about/', '/writing/', '/writing/production-ai-2027-plumbing/']) {
    for (const width of [320, 375, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 })
      await page.goto(route)
      const overflows = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
      )
      expect(overflows, `horizontal overflow at ${width}px on ${route}`).toBe(false)
    }
  }
})

const slugs = [
  'contextiq',
  'class-job-seeker',
  'video-steganography-encoder',
  'dunderdebunk',
  'pixtag',
  'petris',
  'formula-bharat-ev',
]

test('printed sleeves never clip their text', async ({ page }) => {
  for (const route of ['/', ...slugs.map((s) => `/projects/${s}/`)]) {
    for (const width of [320, 390, 768, 1366]) {
      await page.setViewportSize({ width, height: 800 })
      await page.goto(route)
      const clipped = await page.evaluate(() =>
        Array.from(document.querySelectorAll<HTMLElement>('.sleeve-h, .hero-sleeve, .hero-name'))
          .filter((el) => el.scrollWidth > el.clientWidth + 1)
          .map((el) => el.textContent),
      )
      expect(clipped, `clipped display type at ${width}px on ${route}`).toEqual([])
    }
  }
})

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false })
  test('animated content is still visible', async ({ page }) => {
    await page.goto('/')
    const hidden = await page.evaluate(() =>
      Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]')).filter(
        (el) => getComputedStyle(el).opacity === '0' || getComputedStyle(el).clipPath !== 'none',
      ).length,
    )
    expect(hidden).toBe(0)
  })
})
