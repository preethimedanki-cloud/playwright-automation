const {test,expect} = require('@playwright/test')

test('check title', async ({browser})=>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://google.com");
    console.log(await page.title());
    await expect(page).toHaveTitle("Google");

});

test.only('without browser context', async ({page})=>
{

    await page.goto("https://google.com");
    console.log (await page.title());
    await expect(page).toHaveTitle("ghoogle");

});