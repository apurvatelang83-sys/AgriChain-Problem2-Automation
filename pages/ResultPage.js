class ResultPage {
    constructor(page) {
        this.page = page;
        this.substringText = '#resultSubstring';
        this.lengthText = '#resultLength';
        this.backBtn = '#backToHomeBtn';
    }

    async getSubstring() {
        return await this.page.textContent(this.substringText);
    }

    async getLength() {
        return await this.page.textContent(this.lengthText);
    }

    async clickBack() {
        await this.page.click(this.backBtn);
    }
}

module.exports = ResultPage;
