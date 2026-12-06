import { test, expect } from '@playwright/test'

test('homepage presents the ACHIDA identity', async ({ page }) => {
  await page.goto('/')
  await expect(page).toHaveTitle(/ACHIDA/)
  await expect(page.getByRole('heading', { name: /Anirudh Chidambaram/i })).toBeVisible()
  await expect(page.getByRole('link', { name: 'All projects' })).toHaveAttribute('href', '/projects/')
  await expect(page.getByText('Researcher')).toHaveCount(0)
})

test('primary routes render', async ({ page }) => {
  for (const route of ['/about', '/projects', '/writing', '/lab']) {
    await page.goto(route)
    await expect(page.locator('main')).toBeVisible()
  }
})

test('mobile navigation exposes the route links', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('/')
  await page.getByText('Menu', { exact: true }).click()
  await expect(page.getByRole('link', { name: 'Projects', exact: true })).toBeVisible()
  await expect(page.getByRole('link', { name: 'About', exact: true })).toBeVisible()
})

test('keyboard navigation exposes a visible skip link', async ({ page }) => {
  await page.goto('/')
  await page.keyboard.press('Tab')
  const skipLink = page.getByRole('link', { name: 'Skip to content' })
  await expect(skipLink).toBeFocused()
  await expect(skipLink).toBeVisible()
})

test('project placeholders are not fake links', async ({ page }) => {
  await page.goto('/projects')
  await expect(page.locator('a[href="#"]')).toHaveCount(0)
  await expect(page.getByText('No public link yet')).toHaveCount(5)
  await expect(page.getByText('Proprietary, not public')).toHaveCount(1)
})

test('key layouts do not overflow at supported widths', async ({ page }) => {
  for (const width of [320, 375, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/')
    const overflows = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    )
    expect(overflows, `horizontal overflow at ${width}px`).toBe(false)
  }
})

test('primary pages have distinct titles', async ({ page }) => {
  const titles = new Set<string>()
  for (const route of ['/', '/about', '/projects', '/writing', '/lab']) {
    await page.goto(route)
    titles.add(await page.title())
  }
  expect(titles.size).toBe(5)
})
