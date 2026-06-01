const { test, expect } = require('@playwright/test');

const LoginPage = require('../test-data/pages/LoginPage.js');
const loginData = require('../test-data/loginData.json');
const RegisterPage = require('../test-data/pages/RegisterPage.js');
const HomePage = require('../test-data/pages/HomePage.js');
const BasePage = require('../test-data/pages/BasePage.js');
const cartPage = require('../test-data/pages/cartPage.js');
const { homedir } = require('node:os');

let page;

test.describe.serial('OpenCart Flow', () => {

    test.beforeAll(async ({ browser }) => {

        page = await browser.newPage();

    });

    test.afterAll(async () => {

        await page.close();

    });

    for (const data of loginData) {

        test(`Search desktop and add items ${data.email}`, async () => {

            test.setTimeout(1200000);

            const CartPage = new cartPage(page);
            const loginPage = new LoginPage(page);
            const registerPage = new RegisterPage(page);
            const homePage = new HomePage(page);
            const basePage = new BasePage(page);

            await page.goto('http://localhost/opencart/upload/');

            await page.evaluate(() => {
                localStorage.clear();
                sessionStorage.clear();
            });

            await registerPage.registerLoginButtonPage();


            await loginPage.login(data.email, data.password);

            await expect(page).toHaveURL(/account/);

            await homePage.clickHomeButton();

            // await homePage.clickMyAccount();
            // //clear the existing address
            // await homePage.clickMyAccountProfile();
            // await homePage.clickExistingAddressBook();

            // //delete the existing address book
            // await homePage.clickDeleteExistingAddressbook();

            await basePage.waitTimeout();

            await homePage.headerBannerClick('Desktops');
            await basePage.waitTimeout();
            await homePage.selectAllOptionfromTab('Show All Desktops');

            await basePage.waitTimeout();
            //adding laptop
            await homePage.ScrollToProductNameAndAddItem('HP LP3065');
            //add to cart with customized 
            await homePage.addToCartItemButton();
            await basePage.waitTimeout();

            //navigate to other tabs Laptop&Notebook 
            await homePage.headerBannerClick('Laptops & Notebooks');
            await basePage.waitTimeout();
            await homePage.selectAllOptionfromTab('Show All Laptops & Notebooks');

            //add two laptop mac and windows
            await homePage.ScrollToProductNameAndAddItem('MacBook Air');
            await basePage.waitTimeout();
            await homePage.ScrollToProductNameAndAddItem('Sony VAIO');

            //navigate to other tabs components
            await homePage.headerBannerClick('Components');
            await basePage.waitTimeout();
            await homePage.selectAllOptionfromTab('Show All Components');

            //click monitor
            await homePage.clickMonitorFromComponent();

            //add two monitors
            await basePage.waitTimeout();
            await homePage.ScrollToProductNameAndAddItem('Samsung SyncMaster 941BW');

            //navigate to other tab for phone and PDAs
            await homePage.clickOtherTabPhone();
            await basePage.waitTimeout();

            //add item
            await homePage.ScrollToProductNameAndAddItem('iPhone');
            await basePage.waitTimeout();
            await homePage.ScrollToProductNameAndAddItem('Palm Treo Pro');

            //navigate to camera tab
            await homePage.NavigateThroughTab('Cameras');
            await basePage.waitTimeout();

            //add camera 
            await homePage.ScrollToProductNameAndAddItem('Nikon D300');
            await basePage.waitTimeout();


            //navigate through the mp3 players
            await homePage.headerBannerClick('MP3 Players');
            await basePage.waitTimeout();
            await homePage.selectAllOptionfromTab('Show All MP3 Players');

            await homePage.ScrollToProductNameAndAddItem('iPod Touch');
            await basePage.waitTimeout();
            await homePage.ScrollToProductNameAndAddItem('iPod Shuffle');
            await basePage.waitTimeout();
            await homePage.ScrollToProductNameAndAddItem('iPod Nano');


        });

        test('add cart / view cart', async () => {

            test.setTimeout(900000);

            const CartPage = new cartPage(page);
            const basePage = new BasePage(page);

            await CartPage.clickOpenCartButton();
            await CartPage.viewCartPageView();
            await CartPage.clickEstimateShipping();
            await CartPage.selectCountry('India');
            await CartPage.selectRegionOfState('Karnataka');
            await CartPage.enterThePostCode('570000');
            await CartPage.clickCheckOutButton();

        });

        test('checkout with billing delivery details', async () => {

            test.setTimeout(1100000);

            const CartPage = new cartPage(page);
            const basePage = new BasePage(page);

            // await CartPage.radioButtonForRegisterAcc();

            // await CartPage.clickContinueButton();

            await CartPage.useExistingAddress();
            await CartPage.BillingDetailsContinueButton();

            // await CartPage.enterNewAddress();

            // await CartPage.enterFirstNameforBilling('Tester');
            // await CartPage.enterLastNameforBilling('ester');
            // await CartPage.enterTheCompanyName('automationCompany');
            // await CartPage.enterfirstAddressforBilling('address1');
            // await CartPage.enterSecondAddressforBilling('address2');
            // await CartPage.enterCityName('Mysore');
            // await CartPage.enterThePostalbillingCode('570000');
            // // await CartPage.enterEmailIDforBilling('testerester@test.in');
            // //  await CartPage.enterTelephoneforBilling('11112222');
            // await CartPage.selectDeliveryCountry('India');
            // await CartPage.selectDeliveryRegion('Karnataka');
            // // await CartPage.enterThePassword('test@1234');
            // // await CartPage.enterTheConfirmPassword('test@1234');
            // // await CartPage.tickSameDeliveryaddress();
            // // await CartPage.privacyPolicyAgreement();
            // await CartPage.continueButtonforBilling();
            await basePage.waitTimeout();
            //continue to billing details
            await CartPage.useExistingDeliveryDetailsAddress();
            await CartPage.continueButtonforDeliveryDetails();
            //comment for the order details
            await CartPage.commentDetailstxt('keep the product item at door only. Dont rang bell');
            await basePage.waitTimeout();
            await CartPage.shippingAddressDeliveryMethodContiueButton();
            //continue with payement 
            await CartPage.clickPaymentMethodCOD();
            //   await CartPage.enterCommentForPaymentMode('We proceed for Cash on Delivery payment mode');
            await basePage.waitTimeout();
            await CartPage.privacyPolicyAgreement();
            await basePage.waitTimeout();
            await CartPage.continueButtonFroDeliveryMethod();

            //click final confirm order 
            await CartPage.clickPaymentShippingConfirmationButton();
            await basePage.waitTimeout();
            await CartPage.clickConfirmOrderWindowPopUp();
            // await CartPage.clickAgainConfirmOrderButton();

            const confirmationStatus = await this.page.locator('h1').textcontext();
            expectChai(confirmationStatus).to.equal('Your order has been placed!');


        });


        test('View Order details', async () => {

            test.setTimeout(1100000);

            const CartPage = new cartPage(page);
            const basePage = new BasePage(page);
            const homePage = new HomePage(page);

            await homePage.clickMyAccount();
            //click the account profile 
            await homePage.clickOrderHistory();

            await homePage.viewOrderItem();
            await basePage.waitTimeout();
            await homePage.scrollFullPage();
            await basePage.waitTimeout();




        });


    }

});