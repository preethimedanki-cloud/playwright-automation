const {test,expect}= require('@playwright/test')

test('32 route.abort() and printing the request and response', async ({page})=>
{
// **/* means any url that has pics should not shown
await page.route('**/*.{png,jpg,jpeg,webp,svg}', route => route.abort());
page.on ('request', request=> console.log(request.url()));
page.on('response', response=> console.log(response.status()));

await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
await page.locator("#userEmail").fill("preethi.medanki@gmail.com");
await page.locator("#userPassword").fill("Preethi21#");
await page.locator("#login").click();

const productname = "ZARA COAT 3";
const productlist = page.locator(".card-body");
await page.locator(".card-body").last().waitFor();


const count = await page.locator(".card-body").count();
console.log(count);
for (let i=0; i<count; i++)
{
    if(await productlist.nth(i).locator("b").textContent()=== productname)
    {
        await productlist.nth(i).locator("text =Add To Cart" ).click();
        break;
    }
 
} 


});