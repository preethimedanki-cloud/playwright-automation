const {test,expect}= require('@playwright/test');
test('hidden and visible validations',async ({page})=>
{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    //await page.goto("https://google.com");
    //await page.goBack();
    //await page.goForward();
    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator("#hide-textbox").click();
     await expect(page.locator("#displayed-text")).toBeHidden();


});