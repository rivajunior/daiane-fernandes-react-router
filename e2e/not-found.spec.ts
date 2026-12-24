import { AxeBuilder } from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

test('an unknown address answers 404 with a page that leads back home', async ({ page }) => {
  const response = await page.goto('/nao-existe')

  expect(response!.status()).toBe(404)
  await expect(page).toHaveTitle('Página não encontrada')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Página não encontrada')
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])

  await page.getByRole('link', { name: 'Voltar para a página inicial' }).click()
  await expect(page).toHaveURL('/')
})
