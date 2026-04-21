const {test,expect} = require('@playwright/test')
let webContext;

test.beforeAll(async ({browser})=>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("#userEmail").fill("preethi.medanki@gmail.com");
    await page.locator("#userPassword").fill("Preethi21#");
    await page.locator("#login").click();
    await page.waitForLoadState('networkidle');
    await context.storageState({path: 'state.json'});
    webContext = await browser.newContext({storageState: 'state.json'});

}); 

test('creating new page ',async ()=>
{

    const productname = "ZARA COAT 3";
    const page = await webContext.newPage();
    await page.goto("https://rahulshettyacademy.com/client");
    const productlist = page.locator(".card-body");
    await   productlist.first().waitFor();
    const count = await productlist.count();
    console.log(count);
    for (let i=0; i<count; i++)
    {
      
        if(await productlist.nth(i).locator("b").textContent()=== productname)
        {
            await productlist.nth(i).locator("text = Add To Cart ").click();
            break;
        }    

    }
    await page.locator("[routerlink*='cart']").click();
    await page.locator("div li").first().waitFor();
    const bool= await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
    expect(bool).toBeTruthy();
    await page.locator("text =Checkout ").click();
    await page.locator(".payment").first().waitFor();
    await page.locator("select.input.ddl").nth(0).selectOption("08");
    await page.locator("select.input.ddl").last().selectOption("21");
    await page.locator("input.input.txt").nth(1).fill("113");
    await page.locator("input.input.txt").nth(2).fill("preethi");
    await page.pause();
    
    



});