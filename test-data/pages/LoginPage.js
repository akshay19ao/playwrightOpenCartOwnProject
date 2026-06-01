const BasePage = require('./BasePage');

class LoginPage extends BasePage {

    constructor(page) {

        super(page);

        this.email = page.locator('#input-email');
        this.password = page.locator('#input-password');
        this.loginBtn = page.locator("input[value='Login']");
    }

    async login(email, password) {

        await this.type(this.email, email);
        await this.type(this.password, password);
        await this.click(this.loginBtn);
    }
}

module.exports = LoginPage;