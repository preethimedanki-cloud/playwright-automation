const { test, expect } = require('@playwright/test');
const { POManager } = require('../../PageObject/POManager');
const data = require("../../Utils/testdata.json");
const dataset = JSON.parse(JSON.stringify(data));

for (const data of dataset) {

    test(`@Web Client App Login ${data.productname}`, async ({ page }) => {
        const url = "https://rahulshettyacademy.com/client/#/auth/login";
        const pomanager = new POManager(page);
        const login = pomanager.getLogin();
        await login.goTo(url);
        await login.loginpage(data.username, data.Password);
        const dashboard = pomanager.getDashboard();
        await dashboard.ProductsearchAddcart(data.productname);
        await dashboard.gotoCart();
        const process = pomanager.getProcess();
        await process.Cartpage(data.productname);
        await process.payment(data.month, data.year, data.c, data.cname);
        await process.shipping(data.country, data.countryName, data.username);
        const orderpage = pomanager.getOrderpage();
        await orderpage.getorderid();
        await orderpage.getorderspage();

    });
}
