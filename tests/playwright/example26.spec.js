const {test,expect,request} = require('@playwright/test')
let token;
 

test.beforeAll(async()=>
{
    const apicontext = await request.newContext();
    const apiresponse = await apicontext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
        {
            data: {userEmail: "preethi.medanki@gmail.com", userPassword: "Preethi21#"}

        })  
    expect(apiresponse.ok()).toBeTruthy();
    const JsonBody =await apiresponse.json();
    token = JsonBody.token;
    console.log(token);

});

test('passing token to browser', async ({page})=>
{
    page.addInitScript(value =>
    { 
        window.localStorage.setItem('token', value);

    }, token );

await page.goto("https://rahulshettyacademy.com/client");

        

});




