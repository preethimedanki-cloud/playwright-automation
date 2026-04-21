const {Login} = require('../PageObject/Login');
const { Dashboard } = require('../PageObject/Dashboard');
const {Process} = require('../PageObject/Process');
const {Orderpage} = require('../PageObject/Orderpage');


class POManager
{
    constructor(page)
    {
        this.page = page;
        this.login = new Login(this.page);
        this.dashboard = new Dashboard(this.page);
        this.process = new Process(this.page);
        this.orderpage = new Orderpage(this.page);


    }

    getLogin()
    {
        return this.login;
    }
    
    getDashboard()
    {
        return this.dashboard;
    }

    getProcess()
    {
        return this.process;
    }

    getOrderpage()
    {
        return this.orderpage;
    }
}

module.exports = {POManager};