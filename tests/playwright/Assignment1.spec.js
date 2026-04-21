const {test} = require('@playwright/test')

test('my 1st assignment', async ({browser})=>
    {
        const context =await  browser.newContext();
        const page = await context.newPage();
        await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
        await page.locator("#userEmail").fill("preethi.medanki@gmail.com");
        await page.locator("#userPassword").fill("Preethi21#");
        await page.locator("#login").click();
        //console.log(await page.locator('b', { hasText: 'ADIDAS ORIGINAL' }).first().textContent());
        console.log(await page.locator(".card-body b").first().textContent());


    });


