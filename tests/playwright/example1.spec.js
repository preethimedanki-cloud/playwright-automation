const {test,expect} = require('@playwright/test')

test('open browser', async ({browser})=>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://google.com");
    

});

test.only('without browser context', async ({page})=>
{

    await page.goto("https://google.com");
   

});