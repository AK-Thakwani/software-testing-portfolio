const { test, expect } = require('@playwright/test');

test('Verify Adactin Homepage', async ({ page }) => {

    // Open website
    await page.goto('https://adactinhotelapp.com/');

    // Verify page title
    await expect(page).toHaveTitle(/Adactin/);

    // Verify username field
    await expect(page.locator('#username')).toBeVisible();

    // Verify password field
    await expect(page.locator('#password')).toBeVisible();

    // Verify login button
    await expect(page.locator('#login')).toBeVisible();

});