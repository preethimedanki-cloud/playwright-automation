const {test}= require('@playwright/test')

test('Dropdowns and Radio Buttons' , async ({page})=>
{

await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
await page.locator("select.form-control").selectOption("Teacher");
await page.locator(".radiotextsty").nth(1).click();
await page.locator("#okayBtn").click();
await page.pause();



});