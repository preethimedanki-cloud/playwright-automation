const {test,expect} = require('@playwright/test')
test('e2e with playwright locators', async ({page}) =>
{
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.getByPlaceholder('email@example.com').fill("preethi.medanki@gmail.com");
    await page.getByPlaceholder('enter your passsword').fill("Preethi21#");
    await page.getByRole('button', {name: 'login'}).click();
    await page.locator(".card-body").filter({hasText :'ZARA COAT 3'}).getByText(" Add To Cart").click();
    await page.getByRole("listitem").getByRole("button", {name: 'Cart'}).click();
    await page.locator("div li").first().waitFor();
    await expect(page.getByText("ZARA COAT 3")).toBeVisible();
    await page.getByRole('button', {name :'Checkout'}).click();
    await page.getByPlaceholder("Select Country").pressSequentially("ind");
    await page.getByRole("button",{name: " India"} ).nth(1).click();
    await page.getByText("Place Order ").click();
    await expect(page.getByText(" Thankyou for the order. ")).toBeVisible();
    await expect(page.getByText("ZARA COAT 3")).toBeVisible();
    let orderId = (await page.locator(".em-spacer-1 .ng-star-inserted").textContent()).trim();
    orderId = orderId.replace(/\|/g, "").trim();

    await page.getByRole("button", { name: 'ORDERS' }).click();

    await page.locator("tr").filter({ hasText: orderId }).getByRole("button", { name: "View" }).click();



 






});

