const { test, expect } = require('@playwright/test');

const LoginPage = require('../pages/loginPage');
const SearchHotelPage = require('../pages/searchHotelpage');
const SelectHotelPage = require('../pages/selectHotelPage');
const BookingPage = require('../pages/bookingPage');
const ItineraryPage = require('../pages/itineraryPage');

test('TC01 - Complete End To End Hotel Booking', async ({ page }) => {
    test.skip(!process.env.ADACTIN_USERNAME || !process.env.ADACTIN_PASSWORD, 'Set Adactin test credentials to run this test');

    test.skip(!process.env.ADACTIN_TEST_CARD_NUMBER, 'Set the demo card number to run the booking test');

    const login = new LoginPage(page);
    const search = new SearchHotelPage(page);
    const select = new SelectHotelPage(page);
    const booking = new BookingPage(page);
    const itinerary = new ItineraryPage(page);

    // Step 1: Login
    await login.open();

    await login.login(process.env.ADACTIN_USERNAME, process.env.ADACTIN_PASSWORD);

    await expect(page).toHaveURL(/SearchHotel/);

    // Step 2: Search Hotel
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

    // Step 3: Select Hotel
    await select.selectHotel();

    await expect(page).toHaveURL(/BookHotel/);

    // Step 4: Book Hotel
    await booking.bookHotel({
        firstName: 'Test',
        lastName: 'Guest',
        address: '100 Example Street',
        cardNumber: process.env.ADACTIN_TEST_CARD_NUMBER,
        cardType: 'VISA',
        expiryMonth: '12',
        expiryYear: '2027',
        cvv: '123'
    });

    console.log('Current URL:', page.url());

    // Step 5: Verify Booking Confirmation
   await expect(booking.orderNumber).toBeVisible({
    timeout: 60000
});
    const orderNumber = await booking.orderNumber.inputValue();

    expect(orderNumber).not.toBe('');

    // Step 6: Open My Itinerary
    await itinerary.openItinerary();

    await expect(page).toHaveURL(/BookedItinerary/);

    // Step 7: Logout
    await itinerary.logout();

    await expect(page.locator('#username')).toBeVisible();

});