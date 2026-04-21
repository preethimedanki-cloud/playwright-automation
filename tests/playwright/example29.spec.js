const {test,request,expect}= require('@playwright/test');
const {APIUtils} = require('../../Utils/APIUtils2');

const loginpayload = {userEmail: "preethi.medanki@gmail.com", userPassword: "Preethi21#"};
const orderpayload = {orders: [{"country": "India",productOrderedId: "6960eae1c941646b7a8b3ed3"}]};
let response;



test.beforeAll( async ()=>
{
    const apicontext = await request.newContext();
    const apiutils = new APIUtils(apicontext,loginpayload);
    response = await apiutils.placeOrder(orderpayload);
    



//create an order

   
});

test('@api token into browser', async ({page})=>
{

    await page.addInitScript(value =>
    {
        window.localStorage.setItem('token', value)
    },response.token);

    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("[routerlink='/dashboard/myorders'].btn.btn-custom").click();

    await page.locator("tr.ng-star-inserted").first().waitFor();
    const table =  page.locator("tr.ng-star-inserted");
    
    const orders = await table.count();
    console.log(orders);
    for(let i=0;i<orders;i++)
    {
        const ordersid= await table.nth(i).locator("[scope='row']").textContent();
        if(response.orderid.includes(ordersid))
        {
            await table.nth(i).locator("button").first().click();
            break;
        }

    }

    const orderIdDetails = await page.locator(".col-text").textContent();
    expect(response.orderid.includes(orderIdDetails)).toBeTruthy();
});


