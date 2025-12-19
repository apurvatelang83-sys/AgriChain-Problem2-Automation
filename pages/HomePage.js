class HomePage {
    constructor(page) {
        this.page = page;
        this.inputBox = '#inputString';
        this.submitBtn = '#submitBtn';
    }

    async enterString(text) {
        await this.page.fill(this.inputBox, text);
    }

    async clickSubmit() {
        await this.page.click(this.submitBtn);
    }
}

module.exports = HomePage;
