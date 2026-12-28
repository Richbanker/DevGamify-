import { test, expect } from '@playwright/test'

test('disables progress transitions when reduced motion is requested', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  const fill = page.getByRole('progressbar', { name: 'Прогресс' }).locator('div')
  await expect(fill).toHaveCSS('transition-property', 'none')

  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await expect(fill).toHaveCSS('transition-property', 'all')
})
