const {test,expect} = require('@playwright/test')

test('Check the link is blinking or not', async ({page})=>
{
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    await expect(page.locator("[href*='documents-request']")).toHaveAttribute("class", "blinkingText");

});