const {test,expect} = require('@playwright/test')


test('select one element from mutiple elements', async ({browser})=>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    const userName = page.locator("#Email");
    const passWord = page.locator("#Password");
    const signIn = page.locator("input[value='Log in']");
    await page.goto("https://demowebshop.tricentis.com/");
    await page.locator(".ico-login").click();
    await userName.fill("preethi.medanki@gmail.com");
    await passWord.fill("Preethi21#");
    await signIn.click();
    //await page.locator("a[href='/apparel-shoes']").first().click();
    console.log(await page.locator("a[href='/apparel-shoes']").first().textContent());
    console.log(await page.locator("a[href='/apparel-shoes']").nth(0).textContent());
    console.log(await page.locator("a[href='/apparel-shoes']").allTextContents());
    await page.pause();

    

});