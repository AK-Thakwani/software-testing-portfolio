class BookingPage {

    constructor(page) {
        this.page = page;
        this.firstName = page.locator('#first_name');
        this.lastName = page.locator('#last_name');
        this.address = page.locator('#address');
        this.cardNumber = page.locator('#cc_num');
        this.cardType = page.locator('#cc_type');
        this.expiryMonth = page.locator('#cc_exp_month');
        this.expiryYear = page.locator('#cc_exp_year');
        this.cvv = page.locator('#cc_cvv');
        this.bookButton = page.locator('#book_now');
        this.orderNumber = page.locator('#order_no');
    }

    async bookHotel(data) {
        await this.firstName.fill(data.firstName);
        await this.lastName.fill(data.lastName);
        await this.address.fill(data.address);
        await this.cardNumber.fill(data.cardNumber);
        await this.cardType.selectOption(data.cardType);
        await this.expiryMonth.selectOption(data.expiryMonth);
        await this.expiryYear.selectOption(data.expiryYear);
        await this.cvv.fill(data.cvv);
        await this.bookButton.click();
    }
}

module.exports = BookingPage;