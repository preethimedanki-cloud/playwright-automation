const {test} = require('@playwright/test')

test('Playwright Special locators', async ({page})=>
{
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.locator(".form-group [name='name']").fill("sony");
    await page.locator(".form-group [name='email']").fill("sony@gmail.com");
    await page.getByPlaceholder('Password').fill("sony123");
    await page.getByLabel('Check me out if you Love IceCreams!').click();
    await page.getByLabel('Gender').selectOption('Female');
    await page.getByLabel('Employed').check();
    await page.locator("[name='bday']").pressSequentially("21-08-1996");
    await page.getByRole("button", {name: 'Submit'}).click();
    await page.getByText("Success! The Form has been submitted successfully!.").isVisible;
    await page.getByRole("link", {name:'Shop'}).click();
    await page.locator("app-card").filter({hasText: 'Nokia Edge'}).getByRole("button").click();
});