class Dashboard
{
    constructor(page)
    {
        this.page = page;
        this.productlist = page.locator(".card-body");
        this.cart =page.locator("[routerlink*='cart']");

        
       
    }
    
async ProductsearchAddcart(productname)
{
    await  this.productlist.first().waitFor();
    const count = await this.productlist.count();
    for (let i=0; i<count; i++)
        {
          
            if(await this.productlist.nth(i).locator("b").textContent()=== productname)
            {
                await this.productlist.nth(i).locator("text = Add To Cart ").click();
                break;
            }    
    
        }
    }
async gotoCart()
{
     
    await this.cart.click();
}
}

module.exports = {Dashboard};