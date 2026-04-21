const {test,expect} = require('@playwright/test')


test('check logout page', async ({browser})=>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    const userName = page.locator("#Email");
    const signIn = page.locator("input[value='Log in']");
    await page.goto("https://demowebshop.tricentis.com/");
    await page.locator(".ico-login").click();
    await userName.fill("preethi.m@gmail.com");
    await page.locator("#Password").fill("Preethi21#");
    await signIn.click();
    console.log(await page.locator(".validation-summary-errors").textContent());
    await expect(page.locator(".validation-summary-errors")).toContainText('unsuccessful');
    await userName.fill("");
    await userName.fill("preethi.medanki@gmail.com");
    await page.locator("#Password").fill("Preethi21#");
    await signIn.click();
    await expect(page.locator(".ico-logout")).toBeVisible();
    await page.pause();

});