const { test, expect } = require('@playwright/test');

test('Successful Login', async ({ page }) => {
    test.skip(!process.env.ADACTIN_USERNAME || !process.env.ADACTIN_PASSWORD, 'Set Adactin test credentials to run this test');

    await page.goto('https://adactinhotelapp.com/');

    await page.locator('#username').fill(process.env.ADACTIN_USERNAME);

    await page.locator('#password').fill(process.env.ADACTIN_PASSWORD);

    await page.locator('#login').click();

    await expect(page).toHaveURL(/SearchHotel/);

    await page.locator('#location').selectOption({ label: 'Sydney' });

    await page.locator('#datepick_in').fill('10/11/2026');

await page.locator('#datepick_out').fill('12/11/2026');

await page.locator('#radiobutton_0').check();

await page.locator('#continue').click();

const orderNumber = page.locator('#order_no');

await expect(orderNumber).toBeVisible();

await expect(orderNumber).not.toHaveValue('');


});