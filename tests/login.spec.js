const { test, expect } = require('@playwright/test');

const LoginPage = require('../test-data/pages/LoginPage.js');
const loginData = require('../test-data/loginData.json');
const RegisterPage = require('../test-data/pages/RegisterPage.js');
const HomePage = require('../test-data/pages/HomePage.js');
const BasePage = require('../test-data/pages/BasePage.js')

const { env } = require('node:process');
const { basename } = require('node:path');


for (const data of loginData) {

    test(`Login Test for ${data.email}`, async ({ page }) => {

        const loginPage = new LoginPage(page);
        const registerPage = new RegisterPage(page);
        const homePage = new HomePage(page);
        const basePage = new BasePage(page);

        await page.goto('http://localhost/opencart/upload/');

        await registerPage.registerLoginButtonPage();


        await loginPage.login(data.email, data.password);

        await expect(page).toHaveURL(/account/);

        await homePage.clickHomeButton();
        
        await basePage.waitTimeout();
        


    });
}