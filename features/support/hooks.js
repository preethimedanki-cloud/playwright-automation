const { Before, After, AfterStep , Status } = require('@cucumber/cucumber');
const {chromium} = require('playwright');
const { POManager } = require('../../PageObject/POManager');

Before(async function() {
 
        const browser = await chromium.launch({headless : false});
        const context = await browser.newContext();
        this.page = await context.newPage();
        this.pomanager = new POManager(this.page);


})

AfterStep(async function({result}) {
    if(result.status=== Status.FAILED)
    {
        await this.page.screenshot({path : 'screenshot1.png'});
    }

})
