const { Given, When, Then, setDefaultTimeout  } = require('@cucumber/cucumber');
const {chromium} = require('playwright');
const { POManager } = require('../../PageObject/POManager');
const {test,expect} = require('@playwright/test')
//setDefaultTimeout(60 * 1000); // global timeout

 Given('login the application with {string} and {string}',{timeout : 100*100}, async function (username, password) {
       const url = "https://rahulshettyacademy.com/client/#/auth/login";
        this.username = username;
        const login = this.pomanager.getLogin();
        await login.goTo(url);
        await login.loginpage(username, password);
    });

 When('order the {string} product', async function (productname) {
        this.productname = productname;
        const dashboard = this.pomanager.getDashboard();
        await dashboard.ProductsearchAddcart(this.productname);
        await dashboard.gotoCart();
    });

 When('Enter the details and complete the payment',async function () {
        
        const process = this.pomanager.getProcess();
        await process.Cartpage(this.productname);
        await process.payment("08", "21", "123", "Preethi");
        await process.shipping("Ind", "India", this.username)
    });

Then('check the Order history', async function () {
        const orderpage = this.pomanager.getOrderpage();
        await orderpage.getorderid();
        await orderpage.getorderspage();
    });

Given('login the demo application with {string} and {string}',{timeout : 100*100}, async function (username, password) {
        await this.page.goto("https://demowebshop.tricentis.com/");
           await this.page.locator(".ico-login").click();
           await this.page.locator("#Email").fill(username);
           await this.page.locator("#Password").fill(password);
           await this.page.locator("input[value='Log in']").click();
           
       
    });

Then('Errormessage should be displayed', async function () {
           console.log(await this.page.locator(".validation-summary-errors").textContent());
           await expect(this.page.locator(".validation-summary-errors")).toContainText('Login was unsuccessful. Please correct the errors and try again.');
         });


 Given('login the application with different correct credentials {string} and {string}', {timeout : 100*100},async function (username, password) {
           await this.page.goto("https://demowebshop.tricentis.com/");
           await this.page.locator(".ico-login").click();
           await this.page.locator("#Email").fill(username);
           await this.page.locator("#Password").fill(password);
           await this.page.locator("input[value='Log in']").click();
         });

 Then('Logout  should be displayed',{timeout : 100*100}, async function () {
          await expect(this.page.locator(".ico-logout")).toBeVisible();
         });