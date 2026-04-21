const base = require('@playwright/test');
exports.test = base.test.extend(
    {
        testdataOrder:
        {
            username: "preethi.medanki@gmail.com",
            Password: "Preethi21#",
            productname: "ZARA COAT 3",
            year: "21",
            month: "08",
            c: "143",
            cname: "preethi",
            country: "Ind",
            countryName: "India"

        }

    }


)
