const { expect } = require('@playwright/test');
const {test} = require('../Utils/testdatafixture');
const { POManager } = require('../PageObject/POManager');


    test('Client App Login ' ,async ({ page,testdataOrder}) => {
        const url = "https://rahulshettyacademy.com/client/#/auth/login";
        const pomanager = new POManager(page);
        const login = pomanager.getLogin();
        await login.goTo(url);
        await login.loginpage(testdataOrder.username, testdataOrder.Password);
        const dashboard = pomanager.getDashboard();
        await dashboard.ProductsearchAddcart(testdataOrder.productname);
        await dashboard.gotoCart();
        const process = pomanager.getProcess();
        await process.Cartpage(testdataOrder.productname);
        await process.payment(testdataOrder.month, testdataOrder.year, testdataOrder.c, testdataOrder.cname);
        await process.shipping(testdataOrder.country, testdataOrder.countryName, testdataOrder.username);
        const orderpage = pomanager.getOrderpage();
        await orderpage.getorderid();
        await orderpage.getorderspage();

    });

