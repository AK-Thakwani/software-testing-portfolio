const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/loginPage');

test('TC02 - Successful Login', async ({ page }) => {
    test.skip(!process.env.ADACTIN_USERNAME || !process.env.ADACTIN_PASSWORD, 'Set Adactin test credentials to run this test');

    const login = new LoginPage(page);

    // Open website
    await login.open();

    // Verify homepage
    await expect(page).toHaveTitle(/Adactin/);

    // Enter login credentials
    await login.login(process.env.ADACTIN_USERNAME, process.env.ADACTIN_PASSWORD);

    // Verify successful login
    await expect(page).toHaveURL(/SearchHotel/);

    // Verify search hotel page
    await expect(page.locator('#location')).toBeVisible();

});