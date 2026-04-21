const {test,expect}= require('@playwright/test')

test('script to dynamically find the product from product list', async ({page})=>
{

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