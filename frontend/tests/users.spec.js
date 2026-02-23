import { test, expect } from '@playwright/test';

test.describe('Users page', () => {
  test('yeni kullanıcı oluşturma akışı', async ({ page }) => {
    // Users sayfasına git
    await page.goto('/users');

    // Başlık göründü mü?
    await expect(page.getByRole('heading', { name: 'Kullanıcı Yönetimi' })).toBeVisible();

    // Form alanlarını doldur
    const testName = 'Test Kullanıcı ' + Date.now();
    await page.fill('#name', testName);
    await page.fill('#email', 'test' + Date.now() + '@example.com');
    await page.fill('#password', 'secret123');

    // Kaydet
    await page.click('button:has-text("Kaydet")');

    // Başarı mesajını bekle
    await expect(page.getByText('Kullanıcı başarıyla oluşturuldu.')).toBeVisible();

    // Tablo satırlarından birinde isim görünüyor mu?
    await expect(page.locator('table tbody')).toContainText(testName);
  });
});
