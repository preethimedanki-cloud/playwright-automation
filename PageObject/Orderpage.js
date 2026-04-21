const { expect } = require('@playwright/test');
class Orderpage
{
    constructor(page)
    {
        this.page = page;
        this.orderidnumber= page.locator(".em-spacer-1 .ng-star-inserted");
        this.orderspage = page.locator("[routerlink='/dashboard/myorders'].btn.btn-custom");
        this.orderstable = page.locator("tr.ng-star-inserted");
        
    }

    async getorderid()
    {
        await expect(this.page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
        const orderid = await this.orderidnumber.textContent();
        return orderid;
    
    }

    async getorderspage()
    {
         const orderid = await this.getorderid();
        await this.orderspage.click();
        await this.orderstable.first().waitFor();
        const orders = await this.orderstable.count();
        for(let i=0;i<orders;i++)
        {
            const ordersid= await this.orderstable.nth(i).locator("[scope='row']").textContent();
            if(await orderid.includes(ordersid))
            {
                await this.orderstable.nth(i).locator("button").first().click();
                break;
            }

        }
          const orderIdDetails = await this.page.locator(".col-text").textContent();
            expect(orderid.includes(orderIdDetails)).toBeTruthy();
        
            

    }

}

module.exports = {Orderpage};