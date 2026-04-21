const {test,expect} = require('@playwright/test')

test('assertions usning toHaveText',async ({page})=>
{
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator("#userEmail").fill("preethi.medanki@gmail.com");
    await page.locator("#userPassword").fill("Preethi21#");
    await page.locator("#login").click();
    const productname = "ZARA COAT 3";
    const productlist = page.locator(".card-body");
    await   productlist.first().waitFor();
    const count = await productlist.count();
    console.log(count);
    for (let i=0; i<count; i++)
    {
      
        if(await productlist.nth(i).locator("b").textContent()=== productname)
        {
            await productlist.nth(i).locator("text = Add To Cart ").click();
            break;
        }    

    }
    await page.locator("[routerlink*='cart']").click();
    await page.locator("div li").first().waitFor();
    const bool= await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
    expect(bool).toBeTruthy();
    await page.locator("text =Checkout ").click();
    await page.locator(".payment").first().waitFor();
    await page.locator("select.input.ddl").nth(0).selectOption("08");
    await page.locator("select.input.ddl").last().selectOption("21");
    await page.locator("input.input.txt").nth(1).fill("113");
    await page.locator("input.input.txt").nth(2).fill("preethi");

    await page.locator("[placeholder*= 'Country']").pressSequentially("ind", { delay : 150});
    const dropdown = await page.locator(".ta-results");
    await dropdown.waitFor();
    const optioncount = await dropdown.locator("button").count();
    for(let i=0; i< optioncount; ++i)
    {
        const text = await dropdown.locator("button").nth(i).textContent();
        if(text === " India")
        {
            await dropdown.locator("button").nth(i).click();
            break;
        }

    }
    await expect(page.locator(".user__name [type = 'text']").first()).toHaveText("preethi.medanki@gmail.com");
    await page.locator(".action__submit").click();
    await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
    const orderid= await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
    console.log(orderid);

    



await page.pause();






   
    
    



});
