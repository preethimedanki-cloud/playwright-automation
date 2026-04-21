const Exceljs = require('exceljs');
const {test,expect} = require('@playwright/test');

const path = "C:/Users/hp/Downloads/download.xlsx";

let change ={rowchange:0,colchange:+2}
//const updatedpath= "C:/Users/hp/Desktop/demoupdated.xlsx";
async function demo(path,searchtext,replacetext,change)
{
    
    const workbook = new Exceljs.Workbook(); 
    await workbook.xlsx.readFile(path);
    
    const worksheet = workbook.getWorksheet('Sheet1');
    const coordinates = await readdemo(worksheet,searchtext);
   if(coordinates.row === -1 || coordinates.column === -1)
{
    console.log("Value not found in Excel:",searchtext);
    return;
} 
   
const cell = worksheet.getCell(coordinates.row,coordinates.column+change.colchange);
cell.value=replacetext;
await workbook.xlsx.writeFile(path);    
}

async function readdemo(worksheet,searchtext)
{ 
    let coordinates = {row:-1,column:-1}
    
     worksheet.eachRow( (row, rowNumber)=>
    {
        row.eachCell( (cell, colNumber)=>
        {
            if(cell.value ===searchtext)
        {
             coordinates.row =rowNumber;
             coordinates.column=colNumber;
            
        }
           
        })
       
    })
     return coordinates;

}

//demo(path,"Apple",350,change);
test('Upload and download and assertions ', async ({page})=>
{
    const updatedprice = "400";
    const updatepricefor = "Apple"
    await page.goto("https://rahulshettyacademy.com/upload-download-test/");
    const download= page.waitForEvent('download');
    await page.locator("#downloadButton").click();
    const dl =await download;
    await dl.saveAs(path);
    await demo(path,updatepricefor,updatedprice,change);
    await page.locator("#fileinput").setInputFiles(path);
    const desiredrow = await page.getByRole("row").filter({has: page.getByText(updatepricefor)});
    await expect(desiredrow.locator("#cell-4-undefined")).toContainText(updatedprice);



});
