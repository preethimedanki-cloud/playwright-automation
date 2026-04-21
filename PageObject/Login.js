class Login
{
    constructor(page)
    {
        this.page = page;
        this.email = page.locator("#userEmail");
        this.password = page.locator("#userPassword");
        this.loginbutton = page.locator("#login");
       

    }
async goTo(url)
    {
        await this.page.goto(url);
    }

    
async loginpage(username, Password)
{
    await this.email.fill(username);
    await this.password.fill(Password);
    await this.loginbutton.click();


}
}

module.exports = {Login};