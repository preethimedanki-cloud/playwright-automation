const {test,expect} = require('@playwright/test');
test('gmail ',async ({page})=>
    {
        await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
        await page.locator("#userEmail").fill("Kyle");
        await page.pause();

        

    });
