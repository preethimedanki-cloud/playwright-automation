const {test,expect}= require('@playwright/test');
test('handling dialouges and hoer:',async ({page})=>
{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    const frame= page.frameLocator("#courses-iframe");
    await frame.locator("li a[href*='lifetime-access']:visible").click();
    const text = await frame.locator(".text h2").textContent();
    console.log(text.split(" ")[1]);



});