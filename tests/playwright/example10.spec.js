const {test,expect} = require('@playwright/test')

test('Check box and assertions', async ({page})=>
{
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    await page.locator("select.form-control").selectOption("Consultant");
    await page.locator(".radiotextsty").last().click();
    await page.locator("#okayBtn").click();
    //assertions to check 
    console.log(await page.locator(".radiotextsty").last().isChecked());
    await expect(page.locator(".radiotextsty").last()).toBeChecked();
    
    // checkbox
    await page.locator("#terms").click();
    //assertion 
    await expect(page.locator("#terms")).toBeChecked();
    // to uncheck the checkbox
    await page.locator("#terms").uncheck();
    //assertion
    expect(await page.locator("#terms").isChecked()).toBeFalsy();
    await page.pause();


});