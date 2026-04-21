const { expect } = require('@playwright/test');
class Process {
    constructor(page) {
        this.page = page;
        this.checkout = page.locator("text =Checkout ");
        this.expirymonth = page.locator("select.input.ddl").nth(0);
        this.expiryyear = page.locator("select.input.ddl").last();
        this.cvv = page.locator("input.input.txt").nth(1);
        this.carddetails = page.locator("input.input.txt").nth(2);
        this.dropdown = page.locator(".ta-results");
        this.submit = page.locator(".action__submit");

    }

    getProduct(productname)
    {
        return this.page.locator("h3:has-text('"+productname+"') ");
        //return this.page.locator(`h3:has-text('${productname}')`);
    }

    async Cartpage(productname) {
        await this.page.locator("div li").first().waitFor();
        const bool = await this.getProduct(productname).isVisible();
        expect(bool).toBeTruthy();
        await this.checkout.click();
    }

    

    async payment(month, year, c, cname) {
        await this.page.locator(".payment").first().waitFor();
        await this.expirymonth.selectOption(month);
        await this.expiryyear.selectOption(year);
        await this.cvv.fill(c);
        await this.carddetails.fill(cname);
    }

    async shipping(country,countryName,username) {
        await this.page.locator("[placeholder*= 'Country']").pressSequentially(country, { delay: 150 });
        await this.dropdown.waitFor();
        const optioncount = await this.dropdown.locator("button").count();
        for (let i = 0; i < optioncount; ++i) {
            const text = await this.dropdown.locator("button").nth(i).textContent();
            if (text.trim() === countryName) {
                await this.dropdown.locator("button").nth(i).click();
                break;
            }

        }
        
        await expect(this.page.locator(".user__name [type = 'text']").first()).toHaveText(username);
        await this.submit.click();

    }
}
module.exports = { Process };