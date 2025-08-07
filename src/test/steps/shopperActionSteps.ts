import { Given, When, Then, setDefaultTimeout } from "@cucumber/cucumber"
import { expect } from "@playwright/test";
import { pageFixture } from "../../hooks/pageFixture.ts";
import data from "../../../.docker/test-data/testdata.json";

setDefaultTimeout(60*1000*4)

Given('user views and lists all the products',{ timeout: 20000 }, async function () {
  const beforeXpath=  "//*[@id='__next']/div/div[4]/main/div/div/div[";
  const AfterXpath = "]/div/div[1]/h2"
  const totalCount = await pageFixture.page.locator("//*[@id='__next']/div/div[4]/main/div/div/div").count();
  for (let i = 1; i <= totalCount; i++) { 
    const itemLocator = await pageFixture.page.locator(beforeXpath + i + AfterXpath);
    const itemText = await itemLocator.textContent();
    console.log(`Item ${i}: ${itemText}`);
  }
});

Given('Shopper adds the items to cart',{ timeout: 20000 }, async function () {
  const beforeXpath= "//*[@id='__next']/div/div[4]/main/div/div/div[";
  const AfterXpath = "]/div/div[2]/div/button";
  const addToCartCount = await pageFixture.page.locator("//*[@id='__next']/div/div[4]/main/div/div/div").count();
  for (let i = 1; i <= 13; i++) { 
    const addToCartLocator = await pageFixture.page.locator(beforeXpath + i + AfterXpath);
    await addToCartLocator.waitFor({ state: 'visible', timeout: 5000 });
      await addToCartLocator.click();
      console.log(`Clicked "Add to Cart" button at index ${i}`);
  }
});

Given('user checkouts all items in the cart',{ timeout: 20000 }, async function () {
   await pageFixture.page.locator("//a[text()='Checkout cart']").click();
   await pageFixture.page.locator("//button[text()='Checkout']").click();
    await pageFixture.page.waitForTimeout(10000); 
  
});