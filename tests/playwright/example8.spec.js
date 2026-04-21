const {test} = require('@playwright/test')

test('wait mechanism', async ({browser})=>
    {
        const context =await  browser.newContext();
        const page = await context.newPage();
        await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
        await page.locator("#userEmail").fill("preethi.medanki@gmail.com");
        await page.locator("#userPassword").fill("Preethi21#");
        await page.locator("#login").click();
        //await page.waitForLoadState('networkidle');   
        await page.locator(".card-body b").last().waitFor();
        console.log(await page.locator(".card-body b").allTextContents());


    });


