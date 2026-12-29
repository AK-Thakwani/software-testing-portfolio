class SearchHotelPage {

    constructor(page) {
        this.page = page;
        this.location = page.locator('#location');
        this.hotel = page.locator('#hotels');
        this.roomType = page.locator('#room_type');
        this.numberOfRooms = page.locator('#room_nos');
        this.checkIn = page.locator('#datepick_in');
        this.checkOut = page.locator('#datepick_out');
        this.adults = page.locator('#adult_room');
        this.searchButton = page.locator('#Submit');
    }

    async searchHotel(data) {
        await this.location.selectOption({ label: data.location });
        await this.hotel.selectOption({ label: data.hotel });
        await this.roomType.selectOption({ label: data.roomType });
        await this.numberOfRooms.selectOption(data.rooms);
        await this.checkIn.fill(data.checkIn);
        await this.checkOut.fill(data.checkOut);
        await this.adults.selectOption(data.adults);
        await this.searchButton.click();
    }
}

module.exports = SearchHotelPage;