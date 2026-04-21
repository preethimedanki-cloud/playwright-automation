const {test, expect} = require('@playwright/test');
test('calendar operations', async ({page})=>
{
    await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/offers");
    const Month="8";
    const Date="21";
    const year="2026";
    const list=[Month,Date,year]
    await page.locator(".react-date-picker__inputGroup").click();
    await page.locator(".react-calendar__navigation__label").click();
    await page.locator(".react-calendar__navigation__label").click();
    await page.getByText(year).click();
    await page.locator(".react-calendar__tile.react-calendar__year-view__months__month").nth(Number(Month)-1).click();
    await page.locator("//abbr[text()='"+Date+"']").click();
    const input=page.locator(".react-date-picker__inputGroup");
    for(let i=0; i<list;i++)
    {
        const expected = await input.nth(i).inputValue();
        expect(expected).toEqual(list[i])
    }















});