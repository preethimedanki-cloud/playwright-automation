const {test, request, expect} = require('@playwright/test');
const {APIUtils2} = require('../Utils/APIUtils2');
const Baseurl  = "https://eventhub.rahulshettyacademy.com";
const apiposturl = 'https://api.eventhub.rahulshettyacademy.com/api/auth/login';
const loginpayload = {email: "sony@yahoo.com",password: "Sony1996#"};
const Gmaillogin = {email: "preethi.medanki@gmail.com",password: "Preethi21#"};
const Orderpayload = {
  eventId: 3,
  customerName: "sony",
  customerEmail: "sony@yahoo.com",
  customerPhone: "+91-9876543210",
  quantity: 1
}

let yahooBookingId;
let yahooresponse;
let token;


test.beforeAll(async ()=>
{
    const apicontext =await request.newContext();
    const apiutils2 = new APIUtils2(apicontext,loginpayload,apiposturl);
    const FetchEventsresponse =  await apiutils2.getFetchEvents();
    yahooBookingId  = await apiutils2.Booking(Orderpayload);
    token = FetchEventsresponse.token;


});





test('Navigate to yahoo', async ({page}) =>
{
    await page.addInitScript(value =>
    {
        window.localStorage.setItem('token', value)
    },token); 

    
    

    await page.route("**/api/bookings*", route =>
    route.continue({
        url: `https://api.eventhub.rahulshettyacademy.com/api/bookings/${yahooBookingId}`
    })
);

await page.goto(`${Baseurl}/bookings/${yahooBookingId}`, { waitUntil: 'networkidle' });

   
     await expect(page.getByText('Access Denied')).toBeVisible();
    await expect(page.getByText('You are not authorized to view this booking')).toBeVisible();
    await page.pause();

     //await expect(page.locator(`text=${Orderpayload.customerEmail}`)).toBeVisible()
   
});



