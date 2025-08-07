import { Before, After } from "@cucumber/cucumber";
import { chromium, Browser, Page} from "@playwright/test";
import { pageFixture } from "./pageFixture";

let page : Page;
let browser : Browser;
 

Before(async function () {
    browser = await chromium.launch({headless: false});
    page = await browser.newPage();
    pageFixture.page = page;
    await page.setViewportSize({width:1536, height:816});
});

After(async function(){
    await page.close(); 
    await browser.close();
    
})
