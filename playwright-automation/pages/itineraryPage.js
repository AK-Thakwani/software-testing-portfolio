class ItineraryPage {

    constructor(page) {
        this.page = page;
        this.itineraryButton = page.getByRole('link', {
            name: 'My Itinerary'
        });
        this.logoutButton = page.locator('#logout');
    }

    async openItinerary() {
        await this.itineraryButton.click();
    }

    async logout() {
        await this.logoutButton.click();
    }
}

module.exports = ItineraryPage;