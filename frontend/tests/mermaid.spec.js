import { test, expect } from '@playwright/test';

test.describe('Mermaid diagrams', () => {
  test('architecture diyagramı render oluyor', async ({ page }) => {
    await page.goto('/architecture');

    // Başlık
    await expect(page.getByRole('heading', { name: 'Project Architecture' })).toBeVisible();

    // Mermaid container görünüyor mu?
    const container = page.locator('.mermaid-container');
    await expect(container).toBeVisible();

    // SVG gerçekten üretildi mi?
    await expect(container.locator('svg')).toBeVisible();
  });

  test('user flow diyagramı render oluyor', async ({ page }) => {
    await page.goto('/user-flow');

    await expect(page.getByRole('heading', { name: 'Kullanıcı Oluşturma Akışı' })).toBeVisible();
    const container = page.locator('.mermaid-container');
    await expect(container.locator('svg')).toBeVisible();
  });
});
