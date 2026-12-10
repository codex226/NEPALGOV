import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test('homepage loads and every in-page link has a destination', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { name: /Everything About Nepal/i })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'How can we help you?' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Federal Ministries' })).toBeVisible()
  const missingTargets = await page.locator('a[href^="#"]').evaluateAll((anchors) =>
    anchors
      .map((anchor) => (anchor as HTMLAnchorElement).getAttribute('href')?.slice(1) ?? '')
      .filter((id) => !id || !document.getElementById(id)),
  )
  expect(missingTargets).toEqual([])
})

test('desktop navigation follows its matching page sections', async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 768 })
  await page.goto('/')
  await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Ministries' }).click()
  await expect(page).toHaveURL(/#ministries$/)
  await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'About' }).click()
  await expect(page).toHaveURL(/#about$/)
})

test('search filters, resets, reports empty results, and restores focus to its trigger', async ({ page }) => {
  await page.goto('/')
  const searchInput = page.locator('#hero-search')
  await searchInput.fill('passport')
  await page.locator('.hero-search button').click()
  const dialog = page.getByRole('dialog', { name: 'Search NepalGov' })
  await expect(dialog).toBeVisible()
  await expect(dialog.getByRole('link', { name: /Passport/ })).toBeVisible()

  await dialog.getByRole('button', { name: 'Public Service' }).click()
  await expect(dialog.getByRole('button', { name: 'Public Service' })).toHaveAttribute('aria-pressed', 'true')
  await dialog.getByPlaceholder('Search...').fill('not-a-real-record')
  await expect(dialog.getByText('No results found')).toBeVisible()
  await dialog.getByRole('button', { name: 'Reset' }).click()
  await expect(dialog.getByText('No results found')).not.toBeVisible()
  await page.keyboard.press('Escape')
  await expect(dialog).not.toBeVisible()
  await expect(page.locator('.hero-search button')).toBeFocused()
})

test('search results navigate to their matching sections and backdrop closes dialog', async ({ page }) => {
  await page.goto('/')
  await page.locator('#site-search').fill('Bagmati')
  await page.locator('.header-search button').click()
  const dialog = page.getByRole('dialog', { name: 'Search NepalGov' })
  await expect(dialog.getByRole('link', { name: /Bagmati Province/ })).toBeVisible()
  await dialog.getByRole('link', { name: /Bagmati Province/ }).click()
  await expect(page).toHaveURL(/#provinces$/)
  await expect(dialog).not.toBeVisible()

  await page.locator('#hero-search').fill('Passport')
  await page.locator('.hero-search button').click()
  await page.locator('.search-overlay').click({ position: { x: 8, y: 8 } })
  await expect(page.getByRole('dialog', { name: 'Search NepalGov' })).not.toBeVisible()
})

test('popular search terms open matching results', async ({ page }) => {
  await page.goto('/')
  for (const [term, result] of [
    ['Passport', 'Passport'],
    ['Citizenship', 'Citizenship Certificate'],
    ['Tax', 'Taxation'],
    ['National ID', 'National Identity Card'],
  ]) {
    await page.getByRole('button', { name: term, exact: true }).click()
    const dialog = page.getByRole('dialog', { name: 'Search NepalGov' })
    await expect(dialog.getByRole('link', { name: new RegExp(result) })).toBeVisible()
    await dialog.getByRole('button', { name: 'Close search' }).click()
  }
})

test('all public service cards launch a matching search', async ({ page }) => {
  await page.goto('/')
  const serviceCards = page.locator('.service-card')
  for (let index = 0; index < await serviceCards.count(); index += 1) {
    const card = serviceCards.nth(index)
    const title = await card.locator('p').textContent()
    await card.click()
    const dialog = page.getByRole('dialog', { name: 'Search NepalGov' })
    await expect(dialog.getByRole('link', { name: new RegExp(title ?? '') })).toBeVisible()
    await dialog.getByRole('button', { name: 'Close search' }).click()
  }
})

test('all ministry cards launch a matching search', async ({ page }) => {
  await page.goto('/')
  const ministryCards = page.locator('.ministry-card')
  for (let index = 0; index < await ministryCards.count(); index += 1) {
    const card = ministryCards.nth(index)
    const title = await card.locator('p').textContent()
    await card.getByRole('button').click()
    const dialog = page.getByRole('dialog', { name: 'Search NepalGov' })
    await expect(dialog.getByRole('link', { name: new RegExp(title ?? '') })).toBeVisible()
    await dialog.getByRole('button', { name: 'Close search' }).click()
  }
})

test('directory filters return relevant results', async ({ page }) => {
  await page.goto('/')
  for (const [label, result] of [
    ['Browse departments', 'Government Departments'],
    ['Browse provinces', 'Bagmati Province'],
    ['Browse local governments', 'Local Governments'],
    ['Browse laws & policies', 'Laws and Policies'],
    ['Browse opportunities', 'Public Service Opportunities'],
  ]) {
    await page.getByRole('button', { name: label }).click()
    const dialog = page.getByRole('dialog', { name: 'Search NepalGov' })
    await expect(dialog.getByRole('link', { name: new RegExp(result) })).toBeVisible()
    await dialog.getByRole('button', { name: 'Close search' }).click()
  }
})

test('notices open details, archive, and a real downloadable sample file', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Read notice' }).first().click()
  const detail = page.getByRole('dialog', { name: 'Notice details' })
  await expect(detail).toBeVisible()
  await expect(detail.getByText(/Confirm current details/)).toBeVisible()
  const downloadPromise = page.waitForEvent('download')
  await detail.getByRole('button', { name: 'Download sample notice' }).click()
  const download = await downloadPromise
  expect(download.suggestedFilename()).toBe('nepalgov-sample-notice.txt')
  await page.keyboard.press('Escape')
  await expect(detail).not.toBeVisible()

  await page.getByRole('button', { name: 'View all notices' }).click()
  const archive = page.getByRole('dialog', { name: 'Latest notices' })
  await expect(archive.locator('.archive-list > button')).toHaveCount(3)
  await archive.locator('.archive-list > button').first().click()
  await expect(page.getByRole('dialog', { name: 'Notice details' })).toBeVisible()
})

test('language and accessibility controls update the interface', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: /Switch language to नेपाली/ }).click()
  await expect(page.locator('html')).toHaveAttribute('lang', 'ne')
  await expect(page.getByRole('heading', { name: /नेपाल सम्बन्धी सबै कुरा/ })).toBeVisible()
  await page.getByRole('button', { name: /Switch language to English/ }).click()
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')

  await page.getByRole('button', { name: 'Accessibility settings' }).click()
  const preferences = page.getByRole('group', { name: 'Accessibility settings' })
  await expect(preferences).toBeVisible()
  await preferences.getByRole('button', { name: 'Increase text size' }).click()
  expect(await page.locator('html').evaluate((element) => (element as HTMLElement).style.zoom)).toBe('110%')
  await preferences.getByRole('button', { name: 'Decrease text size' }).click()
  expect(await page.locator('html').evaluate((element) => (element as HTMLElement).style.zoom)).toBe('100%')
  await preferences.getByRole('button', { name: 'Decrease text size' }).click()
  expect(await page.locator('html').evaluate((element) => (element as HTMLElement).style.zoom)).toBe('90%')
  await expect(preferences.getByRole('button', { name: 'Decrease text size' })).toBeDisabled()
  await preferences.getByRole('button', { name: 'Increase text size' }).click()
  await preferences.getByRole('button', { name: 'High contrast' }).click()
  await expect(preferences.getByRole('button', { name: 'High contrast' })).toHaveAttribute('aria-pressed', 'true')
  await preferences.getByRole('button', { name: 'Close accessibility settings' }).click()
  await expect(preferences).not.toBeVisible()

  await page.getByRole('contentinfo').getByRole('button', { name: 'Accessibility' }).click()
  await expect(preferences).toBeVisible()
})

test('mobile menu opens, closes after navigation, and closes with Escape', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('/')
  const menuButton = page.getByRole('button', { name: 'Toggle navigation' })
  const navigation = page.getByRole('navigation', { name: 'Main navigation' })
  await menuButton.click()
  await expect(navigation).toBeVisible()
  await navigation.getByRole('link', { name: 'Provinces' }).click()
  await expect(page).toHaveURL(/#provinces$/)
  await expect(menuButton).toHaveAttribute('aria-expanded', 'false')
  await menuButton.click()
  await page.keyboard.press('Escape')
  await expect(menuButton).toHaveAttribute('aria-expanded', 'false')
})

for (const viewport of [
  { width: 375, height: 812 },
  { width: 390, height: 844 },
  { width: 430, height: 932 },
  { width: 768, height: 1024 },
  { width: 1366, height: 768 },
  { width: 1920, height: 1080 },
]) {
  test(`responsive layout at ${viewport.width}px has no horizontal overflow`, async ({ page }) => {
    await page.setViewportSize(viewport)
    await page.goto('/')
    await expect(page.locator('.hero')).toBeVisible()
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth)
    expect(overflow).toBe(false)
  })
}

test('homepage has no browser console errors or failed network requests', async ({ page }) => {
  const consoleErrors: string[] = []
  const failedRequests: string[] = []
  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text())
  })
  page.on('pageerror', (error) => consoleErrors.push(error.message))
  page.on('requestfailed', (request) => failedRequests.push(`${request.url()}: ${request.failure()?.errorText}`))
  await page.goto('/')
  await expect(page.getByRole('heading', { name: /Everything About Nepal/i })).toBeVisible()
  expect(consoleErrors).toEqual([])
  expect(failedRequests).toEqual([])
})

test('production JavaScript and CSS stay within transfer budgets', async ({ page }) => {
  test.skip(!process.env.PLAYWRIGHT_BASE_URL, 'This asset budget is checked against the production preview')
  await page.goto('/')
  const assetSizes = await page.evaluate(() => performance.getEntriesByType('resource')
    .map((entry) => {
      const resource = entry as PerformanceResourceTiming
      const pathname = new URL(resource.name).pathname
      return { type: pathname.endsWith('.js') ? 'js' : pathname.endsWith('.css') ? 'css' : null, bytes: resource.decodedBodySize }
    })
    .filter((asset) => asset.type !== null))
  const javascriptBytes = assetSizes.filter((asset) => asset.type === 'js').reduce((total, asset) => total + asset.bytes, 0)
  const stylesheetBytes = assetSizes.filter((asset) => asset.type === 'css').reduce((total, asset) => total + asset.bytes, 0)
  expect(javascriptBytes).toBeGreaterThan(0)
  expect(javascriptBytes).toBeLessThan(300 * 1024)
  expect(stylesheetBytes).toBeGreaterThan(0)
  expect(stylesheetBytes).toBeLessThan(30 * 1024)
})

test('accessibility scan has no critical or serious WCAG violations', async ({ page }) => {
  await page.goto('/')
  const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze()
  const serious = results.violations.filter((violation) => ['critical', 'serious'].includes(violation.impact ?? ''))
  expect(serious).toEqual([])
})
