class RegisterPage {

    constructor(page) {

        this.page = page;

        this.firstName = page.locator('#input-firstname');
        this.lastName = page.locator('#input-lastname');
        this.email = page.locator('#input-email');
        this.password = page.locator('#input-password');
        this.agree = page.locator("input[name='agree']");
        this.continueBtn = page.locator("button[type='submit']");
        this.accountLoginbutton = page.locator("//span[normalize-space()='My Account']");
        this.loginButton = page.locator("//a[contains(text(),'Login')]");
        this.desktopHomePage = page.locator("//s[text()='Desktops']");
    }

    async registerUser(user) {

        await this.firstName.fill(user.firstName);
        await this.lastName.fill(user.lastName);
        await this.email.fill(user.email);
        await this.password.fill(user.password);

        await this.agree.check();

        await this.continueBtn.click();

        await this.accountLoginbutton.click();

        await this.loginButton.click();

    }


    async registerLoginButtonPage()
    {
        await this.accountLoginbutton.click();

        await this.loginButton.click();
    }

    async showAllOptions()
    {

        

    }
}

module.exports = RegisterPage;