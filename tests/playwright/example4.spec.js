const {test,expect} = require('@playwright/test')


test('check error message', async ({browser})=>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://demowebshop.tricentis.com/");
    await page.locator(".ico-login").click();
    await page.locator("#Emai").fill("preethi.m@gmail.com");
    await page.locator("#Password").fill("Preethi21#");
    await page.locator("input[value='Log in']").click();
    console.log(await page.locator(".validation-summary-errors").textContent());
    await expect(page.locator(".validation-summary-errors")).toContainText('Login was unsuccessful. Please correct the errors and try again.');



});