const {test,expect} = require('@playwright/test')


test('css selector and login', async ({browser})=>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://demowebshop.tricentis.com/");
    await page.locator(".ico-login").click();
    await page.locator("#Email").fill("preethi.medanki@gmail.com");
    await page.locator("#Password").fill("Preethi21#");
    await page.locator("input[value='Log in']").click();


});