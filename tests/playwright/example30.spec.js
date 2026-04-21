const {test,request,expect}= require('@playwright/test');
const {APIUtils} = require('../../Utils/APIUtils');

const loginpayload = {userEmail: "preethi.medanki@gmail.com", userPassword: "Preethi21#"};
const orderpayload = {orders: [{"country": "India",productOrderedId: "6960eae1c941646b7a8b3ed3"}]};
let response;
const fakePayLoadOrders = { data: [], message: "No Orders" };
test.beforeAll( async ()=>
{
    const apicontext = await request.newContext();
    const apiutils = new APIUtils(apicontext,loginpayload);
    response = await apiutils.placeOrder(orderpayload);
    });

test('token into browser', async ({page})=>
{
    await page.addInitScript(value =>
    {
        window.localStorage.setItem('token', value)
    },response.token);

    await page.goto("https://rahulshettyacademy.com/client");
await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*", async route=>
{
  const apiresponse = await page.request.fetch(route.request());
  let body = JSON.stringify(fakePayLoadOrders);
  await route.fulfill(
    {
        response,
        body,

    });

});

    await page.locator("[routerlink='/dashboard/myorders'].btn.btn-custom").click();
    await page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*");
    console.log(await page.locator(".mt-4").textContent());

    
});


