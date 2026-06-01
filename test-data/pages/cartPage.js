const { basename } = require("node:path");
const BasePage = require("./BasePage");

class cartPage {

    constructor(page) {
        this.page = page;
    }

    get openCartHomePageButton() {
        return this.page.locator("//button[@class='btn btn-inverse btn-block btn-lg dropdown-toggle']//i[@class='fa fa-shopping-cart']");
    }

    get viewCartbutton() {
        return this.page.locator("//strong[contains(.,'View Cart')]");
    }

    get estimateShippingbutton() {
        return this.page.locator("//a[contains(.,'Estimate Shipping & Taxes')]");
    }

    get radioButtonForRegistrercartpage() {
        return this.page.locator("//input[@value='register']");
    }

    get continueButtonCartPage() {
        return this.page.locator("//input[@id='button-account' and @value='Continue']");
    }

    get continueButtonForBilling() {
        return this.page.locator("//input[@id='button-register' and @value='Continue']")
    }

    get firstNameBilling() {
        return this.page.locator("//input[@id='input-payment-firstname']");
    }

    get lastNameBilling() {
        return this.page.locator("//input[@id='input-payment-lastname']");
    }

    get emailIDBilling() {
        return this.page.locator("//input[@id='input-payment-email']");
    }

    get telephoneNumberBilling() {
        return this.page.locator("//input[@id='input-payment-telephone']");
    }

    get companyNameBilling() {
        return this.page.locator("//input[@id='input-payment-company']");
    }

    get addressBillingone() {
        return this.page.locator("//input[@id='input-payment-address-1']");
    }

    get addressBillingTwo() {
        return this.page.locator("//input[@id='input-payment-address-2']");
    }

    get cityAddressBilling() {
        return this.page.locator("//input[@id='input-payment-city']");
    }

    get postalcodeBilling() {
        return this.page.locator("//input[@id='input-payment-postcode']");
    }

    get checkBoxforSameDeliveryAddress() {
        return this.page.locator("//input[@name='shipping_address']");
    }

    get privacyPolicyCheckBox() {
        return this.page.locator("//input[@name='agree']");
    }

    get billingPassword() {
        return this.page.locator("//input[@id='input-payment-password']");
    }

    get billingConfirmPassword() {
        return this.page.locator("//input[@id='input-payment-confirm']");
    }

    get checkoutCartButton() {
        return this.page.locator("//a[@class='btn btn-primary']");

    }


    get radioButtonExistingAddress() {
        return this.page.locator("//input[@value='existing']");
    }

    get shippingContinueBillingDetailsButton() {
        return this.page.locator("//input[@id='button-payment-address']");
    }

    get buttonDeliveryMethodShippingContinue() {
        return this.page.locator("//input[@id='button-shipping-method']");
    }

    get commentProductItem() {
        return this.page.locator("//textarea[@name='comment']");
    }

    get paymentCashOnDelivery() {
        return this.page.locator("//input[@name='payment_method']");
    }

    get cashOnDeliverymodeComment() {
        return this.page.locator("//textarea[contains(.,'text')]");
    }

    get buttonForDeliveryMethodContinueButton() {
        return this.page.locator("//input[@id='button-payment-method']");
    }

    get finalConfirmationbillingButton() {
        return this.page.locator("//input[@id='button-confirm']");
    }

    get newAddressRadioButton() {
        return this.page.locator("//input[@value='new']");
    }

    get deliveryExistingradioButton() {
        return this.page.locator("//label[normalize-space()='I want to use an existing address']//input[@name='shipping_address']");
    }

    get ContinueButtonForBillingDetails() {
        return this.page.locator("//input[@id='button-payment-address']");
    }

    get continueButtonForDelDetails() {
        return this.page.locator("//input[@id='button-shipping-address']");
    }

    async randomNumberFordata() {
        const randomdata = Math.floor(1000 + Math.random() * 9000);

        console.log(randomdata);

        return randomdata;
    }

    async clickOpenCartButton() {
        await this.openCartHomePageButton.click();
    }

    async viewCartPageView() {
        await this.viewCartbutton.click();
    }

    async clickEstimateShipping() {
        await this.estimateShippingbutton.click();
    }

    async selectCountry(countryName) {
        const countryDropdown =
            this.page.locator("//select[@id='input-country']");

        await countryDropdown.selectOption({
            label: countryName
        });
    }

    async selectRegionOfState(RegionState) {
        const RegionDropdown = this.page.locator("//select[@id='input-zone']");

        await RegionDropdown.selectOption({
            label: RegionState

        });
    }

    async enterThePostCode(postalCode) {
        const postalCodeText = this.page.locator("//input[@id='input-postcode']");
        await postalCodeText.fill(postalCode);
    }

    async clickCheckOutButton() {
        // const scrollTocheckoutButton = await this.page.locator
        await this.checkoutCartButton.scrollIntoViewIfNeeded();

        await this.checkoutCartButton.click();
    }

    async radioButtonForRegisterAcc() {
        await this.radioButtonForRegistrercartpage.click();
    }

    async clickContinueButton() {
        await this.continueButtonCartPage.click();
    }

    async enterFirstNameforBilling(firstName) {
        const randomNumber = await this.randomNumberFordata();

        await this.firstNameBilling.fill(firstName + randomNumber);
    }

    async enterNewAddress() {
        await this.newAddressRadioButton.click();
    }

    async enterLastNameforBilling(secondName) {
        const randomNumber = await this.randomNumberFordata();

        await this.lastNameBilling.fill(secondName + randomNumber);
    }

    async enterEmailIDforBilling(emailID) {
        await this.emailIDBilling.fill(emailID);
    }

    async enterTelephoneforBilling(telephoneNumber) {
        await this.telephoneNumberBilling.fill(telephoneNumber);
    }

    async enterTheCompanyName(companyName) {
        const randomNumber = await this.randomNumberFordata();
        await this.companyNameBilling.fill(companyName + randomNumber);
    }

    async enterfirstAddressforBilling(firstAddress) {
        await this.addressBillingone.fill(firstAddress);
    }

    async enterSecondAddressforBilling(secondAddress) {
        await this.addressBillingTwo.fill(secondAddress)
    }

    async enterCityName(cityName) {
        await this.cityAddressBilling.fill(cityName);
    }

    async enterThePostalbillingCode(postalCityCode) {
        await this.postalcodeBilling.fill(postalCityCode);
    }


    async selectDeliveryCountry(deliveryCountryName) {
        const countryDropdown =
            this.page.locator("//select[@id='input-payment-country']");   //<---change xpath payment id

        await countryDropdown.selectOption({
            label: deliveryCountryName
        });
    }


    async selectDeliveryRegion(deliveryRegionName) {
        const countryDropdown =
            this.page.locator("//select[@id='input-payment-zone']");

        await countryDropdown.selectOption({
            label: deliveryRegionName
        });
    }

    async enterThePassword(enterThePassword) {
        await this.billingPassword.fill(enterThePassword);
    }

    async enterTheConfirmPassword(enterTheConirmPassword) {
        await this.billingConfirmPassword.fill(enterTheConirmPassword);
    }

    async tickSameDeliveryaddress() {
        await this.checkBoxforSameDeliveryAddress.click();
    }

    async privacyPolicyAgreement() {
        await this.privacyPolicyCheckBox.click();

    }

    async useExistingDeliveryDetailsAddress() {
        await this.deliveryExistingradioButton.click();
    }

    async continueButtonforDeliveryDetails() {
        await this.continueButtonForDelDetails.click();
    }

    async continueButtonFroDeliveryMethod() {
        await this.buttonForDeliveryMethodContinueButton.click();
    }

    async BillingDetailsContinueButton() {
        await this.ContinueButtonForBillingDetails.click();
    }

    async shippingAddressDeliveryMethodContiueButton() {
        await this.buttonDeliveryMethodShippingContinue.click();
    }

    async useExistingAddress() {
        await this.radioButtonExistingAddress.click();
    }

    async commentDetailstxt(productComment) {
        await this.commentProductItem.fill(productComment);
    }

    async clickPaymentMethodCOD() {
        await this.paymentCashOnDelivery.click();
    }

    async enterCommentForPaymentMode(cashOnDeliveryComment) {
        const commentBox = this.page.locator("//textarea[@name='comment']");

        await commentBox.waitFor({ state: 'visible' });

        await commentBox.click();

        await this.page.keyboard.press('Control+A');

        await this.page.keyboard.press('Backspace');

        await commentBox.fill(cashOnDeliveryComment);
    }

    async clickCOntinuePaymentmodebutton() {
        await this.paymentContinueButton.click();
    }

    async clickPaymentShippingConfirmationButton() {

        await this.finalConfirmationbillingButton.click();
    }

    async clickAgainConfirmOrderButton() {
        const confirmorderButttonAgain = await this.page.locator("//input[@id='button-confirm']").isEnabled();
        await this.confirmorderButttonAgain.click();
    }


    async clickConfirmOrderWindowPopUp() {
        let isDialogAppeared = false;

        this.page.once('dialog', async dialog => {

            isDialogAppeared = true;

            console.log(dialog.message());

            await dialog.accept();
        });

        await this.page.locator('#button-confirm').click();

        console.log('Dialog appeared:', isDialogAppeared);

        if(true)
        {
            await this.finalConfirmationbillingButton.click();
        }
    }

}

module.exports = cartPage;