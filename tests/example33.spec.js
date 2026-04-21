const {test,expect} = require('@playwright/test');
test('screen shot ',async ({page})=>
    {
        await page.goto("https://google.com");
        await page.screenshot({path: 'google.png'});

    });
test.only('visual testing ',async ({page})=>
    {
        await page.goto("https://gmail.com");
        expect (await page.screenshot()).toMatchSnapshot('amazon.png');
      

    });

