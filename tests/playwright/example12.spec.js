const {test} = require('@playwright/test')
test('handling child window and promise', async ({browser})=>
{

    const context =await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const documentLink =page.locator("[href*='documents-request']")

    const [newpage] =await Promise.all([
        context.waitForEvent('page'),
        documentLink.click()])
    const text =await newpage.locator(".red").textContent();
    const data = text.split('@');
    const domain =await data[1].split(" ")[0]
    //console.log(domain);
    await page.locator("#username").fill(domain);
    

   
    
   





});