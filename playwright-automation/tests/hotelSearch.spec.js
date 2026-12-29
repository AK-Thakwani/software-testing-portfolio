const { test, expect } = require('@playwright/test');

const LoginPage = require('../pages/loginPage');
const SearchHotelPage = require('../pages/searchHotelpage');

test('Valid Hotel Search', async ({ page }) => {
    test.skip(!process.env.ADACTIN_USERNAME || !process.env.ADACTIN_PASSWORD, 'Set Adactin test credentials to run this test');

    const login = new LoginPage(page);
    const search = new SearchHotelPage(page);

    await login.open();

    await login.login(process.env.ADACTIN_USERNAME, process.env.ADACTIN_PASSWORD);

    await expect(page).toHaveURL(/SearchHotel/);

    await search.searchHotel({
        location: 'Sydney',
        hotel: 'Hotel Creek',
        roomType: 'Standard',
        rooms: '1',
        checkIn: '10/11/2026',
        checkOut: '12/11/2026',
        adults: '2'
    });

    await expect(page).toHaveURL(/SelectHotel/);

});