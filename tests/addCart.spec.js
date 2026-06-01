const { test, expect } = require('@playwright/test');

const LoginPage = require('../test-data/pages/LoginPage.js');
const RegisterPage = require('../test-data/pages/RegisterPage.js');
const HomePage = require('../test-data/pages/HomePage.js');
const BasePage = require('../test-data/pages/BasePage.js');
const cartPage = require('../test-data/pages/cartPage.js');


test('open cart and add the address ', async ({ page }) => {

    test.setTimeout(900000);

     const CartPage = new cartPage(page);

    await CartPage.clickOpenCartButton();

    await CartPage.viewCartPageView();

    await CartPage.clickEstimateShipping();

    await CartPage.selectCountry('India');

    await CartPage.selectRegionOfState('Karnataka');

    await CartPage.enterThePostCode('570000');

    await CartPage.clickCheckOutButton();

    
});