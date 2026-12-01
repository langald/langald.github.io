import { test, expect } from '@playwright/test'

// See here how to get started:
// https://playwright.dev/docs/intro
test('visits the app root url', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('My name is Larissa Angald')
})

test.describe('/ui-kit', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ui-kit')
  })

  test('shows the typography samples', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Typography' })).toBeVisible()

    const samples = [
      ['H1 Header 1', '96px'],
      ['H2 Header 2', '60px'],
      ['H3 Header 3', '42px'],
      ['H4 Header 4', '32px'],
      ['H5 Header 5', '26px'],
      ['H6 Header 6', '20px'],
      ['p Text Large', '20px'],
      ['p Text', '16px'],
    ] as const

    for (const [text, fontSize] of samples) {
      await expect(page.getByText(text, { exact: true })).toHaveCSS('font-size', fontSize)
    }
  })

  test('uses the mobile font sizes on narrow screens', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 800 })

    const samples = [
      ['H1 Header 1', '42px'],
      ['H2 Header 2', '36px'],
      ['H3 Header 3', '30px'],
      ['H4 Header 4', '28px'],
      ['H5 Header 5', '24px'],
      ['H6 Header 6', '20px'],
      ['p Text Large', '20px'],
      ['p Text', '16px'],
    ] as const

    for (const [text, fontSize] of samples) {
      await expect(page.getByText(text, { exact: true })).toHaveCSS('font-size', fontSize)
    }
  })

  test('shows the color swatches', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Colors' })).toBeVisible()

    const rows = [
      ['Background colors', ['F2E9E4', 'E9E3DE', 'F7F5F1']],
      ['Primary color', ['5E5653']],
      ['Secondary color', ['E0E7D7']],
      ['Accent colors', ['AF9AC9', '8E6FB4']],
    ] as const

    for (const [name, colors] of rows) {
      await expect(page.getByRole('list', { name }).getByRole('listitem')).toHaveText([...colors])
    }
  })
})
