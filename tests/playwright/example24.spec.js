const {test,expect}= require('@playwright/test');
test('handling dialouges and hoer:',async ({page})=>
{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    page.on('dialog', dialog=> dialog.accept());
    //page.on('dailog', dialog=> dialog.dismiss());
    await page.locator("#confirmbtn").click();
    await page.locator("#mousehover").hover();


});