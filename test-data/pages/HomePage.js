class HomePage {

    constructor(page) {
        this.page = page;
    }

    

   get openCartHomePageButton() {
        return this.page.getByRole('link', { name: 'Your Store' });
    }


      get showAllDesktopLayout()
    {
        return this.page.locator("//a[text()='Show All Desktops']");
    }

    get chooseMonitorFromComponent()
    {
        return this.page.locator("//div[@class='col-sm-3']//a[contains(text(),'Monitors (2)')]");
    }

   get otherTabLikePhoneandMobile()
{
    return this.page.getByRole('link', {
        name: 'Phones & PDAs',
        exact: true
    });
}

    get addToCartButtonItem()
    {
        return this.page.locator("//button[@id='button-cart']");
    }


    get clickTabletTabFromHomePage()
    {
        return this.page.locator("//ul[@class='nav navbar-nav']//a[contains(text(),'Tablets')]");
    }

    get myAccountButton()
    {
        return this.page.locator("//span[contains(.,'My Account')]");
    }

    get myAccountProfile()
    {
        return this.page.locator("//ul[@class='dropdown-menu dropdown-menu-right']//a[normalize-space()='My Account']");
    }

    get existingAddressbookpage()
    {
        return this.page.locator("//a[contains(.,'Address Book')]");
    }

    get deleteExistingAddressBook()
    {
        return this.page.locator("//a[contains(.,'Delete')]");
    }

    get clickOrderHistorybutton()
    {
        return this.page.locator("//ul[@class='dropdown-menu dropdown-menu-right']//a[normalize-space()='Order History']");
    }

    get vieworderItemButton()
    {
        return this.page.locator("//i[@class='fa fa-eye']"); 
    }


      async clickSelector(ele) 
      {
            await BasePage.waitTimeout();
        try {

            await ele.click();
             await basepage.waitTimeout();
            
        } catch (error) {
            await basepage.waitTimeout();
            await ele.click();
           await basepage.waitTimeout();
        }
       
       

    }


  

     async clickHomeButton() {

        await this.openCartHomePageButton.waitFor({
            state: 'visible'
        });

        await this.openCartHomePageButton.click();
    }

    async clickMyAccount()
    {
        await this.myAccountButton.click()
    }

    async clickOrderHistory()
    {
        await this.clickOrderHistorybutton.click();
    }

    async viewOrderItem()
    {
        await this.vieworderItemButton.click();
    }

    async scrollFullPage()
    {
        await page.evaluate(() => window.scrollBy(0, 500));
    }

    async clickMyAccountProfile()
    {
        return this.myAccountProfile.click();
    }

    async clickExistingAddressBook()
    {
        return this.existingAddressbookpage.click();
    }

   async clickDeleteExistingAddressbook(page)
{
    page.once('dialog', async dialog => {

        console.log(dialog.message());

        await dialog.accept();

    });

    await this.deleteExistingAddressBook.click();
}

   async headerBannerClick(headerName)
{
    const headerBannerclickhover =
        this.page.locator(`//a[text()='${headerName}']`);

    await headerBannerclickhover.waitFor({
        state: 'visible'
    });

    await headerBannerclickhover.hover();
}


async selectShowAllDesktop()
{
    await this.showAllDesktopLayout.click();
}

async selectAllOptionfromTab(showAllOption)
{
   const clickdropdowntab = this.page.locator("//a[text()='"+showAllOption+"']");

await clickdropdowntab.waitFor({
    state: 'visible'
});

await clickdropdowntab.click();
}

async clickMonitorFromComponent()
{
    await this.chooseMonitorFromComponent.click();
}


async ScrollToProductNameAndAddItem(productName)
{
    //  const product = this.page.locator(`//a[text()='${productName}']`);

    // await product.waitFor({
    //     state: 'visible'
    // });

    const addToCartButton = this.page.locator(`//a[text()='${productName}']/ancestor::div[@class='product-thumb']//button[contains(@onclick,'cart.add')]`);

    await addToCartButton.click();
}

async addToCartItemButton()
{
    await this.addToCartButtonItem.click();
}


async NavigateThroughTab(navigationheaderTab)
{
    const tabSelect = await this.page.locator("//a[text()='"+navigationheaderTab+"']");
    await tabSelect.click();
}
    
async clickOtherTabPhone()
{
    await this.otherTabLikePhoneandMobile.click();
}

async clickTabletTab()
{
    await this.clickTabletTabFromHomePage.click();
}

async switchClient() {
        await this.scrollInToViewSelector(await this.switchClientButton);

        await this.clickSelector(await this.switchClientButton);
        await this.browserWait(1000);
        

    }


    async selectClientDropdown() {

        await this.clickSelector(this.selectClientDropdownButton);

    }



    async enterClientName(clientName) {
        await this.clickSelector($("(//*[@class='select2-result-label'])[contains(text(),'" + clientName + "')]"));

    }


    async clientSubmit() {

        await this.clickSelector(await this.switchButton);
        await this.browserWait(1000);
       
    }



    async clickModuleDropdown() {
        await this.clickSelector(this.moduleDropdown);
    }
    async selectModule(module) {
        await this.setValueToElement(this.moduleDropdownInputField, module);

    }

    async submitModule() {
        await this.clickSelector(this.moduleResult);
    }



    async clickOnShowFilterButton() {
        await this.clickSelector(this.showFilterButton);
    }


    async chooseLocationFromFilters(location) {


        var result = this.locationNameAlreadySelected.getText();

        if (result == 'All') {
            await this.clickSelector(this.locationNameAlreadySelected);
            await this.clickSelector($("//ul[@role='listbox']/li[@role='option']/div/span[text()='" + location + "']"));


        } else if (result == location) {
            console.log(result + " is already selected");
            await this.clickSelector(this.collapseFilterButton);


        } else if (result !== location) {

            await this.clickSelector(this.locationNameAlreadySelected);
            await this.clickSelector($("//ul[@role='listbox']/li[@role='option']/div/span[text()='" + location + "']"));


        }

    }




    async systemDate() {
        const dt = new Date();
        const dt_str = "" + (dt.getMonth() + 1) + "-" + dt.getDate() + "-" + dt.getFullYear();  
        return dt_str
    }


    async clickEnterKeyBoardEvent() {
        await browser.keys(ENTER_KEY);
    }

    async passKeyBoardEvent(keys) {
        await browser.keys(keys);
    }

    async moduleValue() {
        let module;

        if (configValues.isPiplineConfig) {


            return module = configValues.module;


        } else {


            return module = urlValues.loginInApplication[configValues.environment].module;


        }

    }

    async locationValue() {
        let location;

        if (configValues.isPiplineConfig) {



            return location = configValues.location;

        } else {


            return location = urlValues.loginInApplication[configValues.environment].location;


        }
    }



    async clickSelector(ele) {

        await this.waitUntilSpinnerLoads();
        try {

            await ele.click();
            
        } catch (error) {
            await this.waitUntilSpinnerLoads();
            await ele.click();
            await this.waitUntilSpinnerLoads();
            
        }
       
       

    }
    

}

module.exports = HomePage;