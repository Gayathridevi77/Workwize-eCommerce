import { Given, When, Then, setDefaultTimeout } from "@cucumber/cucumber"
import { expect } from "@playwright/test";
import { pageFixture } from "../../hooks/pageFixture.ts";
import data from "../../../.docker/test-data/testdata.json";

setDefaultTimeout(60*1000*4)
//Enters Shopper's name in Registration page
Given('User enters the shopper Name as {string}', async function (shoppername:string) {
   await pageFixture.page.locator("//label[text()='Name']/following-sibling::input").waitFor({ state: 'attached' });
  await pageFixture.page.locator("//label[text()='Name']/following-sibling::input").fill(data.shoppername);
});

//Enters Shopper's Email in Registration page
Given('User enter the shopper Email', async function () {
  this.generatedmail = `user_${Math.random().toString(36).substring(2, 5)}@example.com`; 
  await pageFixture.page.locator("//label[text()='Email']/following-sibling::input").waitFor({ state: 'attached' });
 await pageFixture.page.locator("//label[text()='Email']/following-sibling::input").fill(this.generatedmail);
});

//Enters Shopper's Password in Registration page
Given('user enters the shopper Password as {string}', async function (shopperpassword:string ) {
  await pageFixture.page.locator("//label[text()='Password']/following-sibling::input").waitFor({ state: 'attached' });
  await pageFixture.page.locator("//label[text()='Password']/following-sibling::input").fill(data.shopperpassword);
});

//Enters Shopper's Password in Registration page
Given('user enters the shopper Password Confirmation as {string}', async function (shopperconfPassword:string) {
  await pageFixture.page.locator("//label[text()='Password confirmation']/following-sibling::input").waitFor({ state: 'attached' });
  await pageFixture.page.locator("//label[text()='Password confirmation']/following-sibling::input").fill(data.shopperConfPassword); 
});

//Enters Shopper's Confirmation Password in Registration page and clicks Register button
Given('user clicks on Register button for Shopper', async function () {
  await pageFixture.page.locator("//button[text()='Register']").waitFor({ state: 'attached' });
    await pageFixture.page.locator("//button[text()='Register']").click();
    await pageFixture.page.waitForTimeout(8000); 
});

//Waits till 'Login' button is visible after successful registration
Then('Shopper Registration should be success',{ timeout: 20000 }, async function () {
  await pageFixture.page.locator("//a[text()='Login']").waitFor({ state: 'attached' });
   await pageFixture.page.waitForTimeout(10000); 
    
});

//Performs Login operations
Given('Shopper performs Login operations', async function () { 
  await pageFixture.page.locator("//a[text()='Login']").click();
  await pageFixture.page.waitForTimeout(10000); 
  await pageFixture.page.locator("//*[@id='__next']/div/div[4]/main/div/div/div[1]/input").fill(this.generatedmail);
  await pageFixture.page.locator("//*[@id='__next']/div/div[4]/main/div/div/div[2]/input").fill(data.shopperpassword);
  await pageFixture.page.locator("//button[text()='Login']").click();
  await pageFixture.page.waitForTimeout(10000);         
});

//User views and lists all products from Browse Items page
Given('user views and lists all the products',{ timeout: 20000 }, async function () {
  const beforeXpath=  "//*[@id='__next']/div/div[4]/main/div/div/div[";
  const AfterXpath = "]/div/div[1]/h2"

  const addToCartCount = await pageFixture.page.locator("//*[@id='__next']/div/div[4]/main/div/div/div").count();
  for (let i = 1; i <= addToCartCount; i++) { 
    const itemLocator = await pageFixture.page.locator(beforeXpath + i + AfterXpath);
    const itemText = await itemLocator.textContent();
    console.log(`Item ${i}: ${itemText}`);
  }
});

//User clicks Add to cart button for all products in the Browse items page
Given('Shopper adds the items to cart', async function () {
  await pageFixture.page.waitForTimeout(10000);  
  const beforeXpath= "//*[@id='__next']/div/div[4]/main/div/div/div[";
  const AfterXpath = "]/div/div[2]/div/button";
  for (let i = 1; i <=13 ; i++) { 
    const addToCartLocator = await pageFixture.page.locator(beforeXpath + i + AfterXpath);
    await addToCartLocator.waitFor({ state: 'visible'});
      await addToCartLocator.click();
      console.log(`Clicked "Add to Cart" button at index ${i}`); 
  }
});

//User clicks 'Checkout'button in the Checkout cart page
Given('user checkouts all items in the cart', async function () {
  await pageFixture.page.locator("//a[text()='Checkout cart']").click();
  const maxAttempts = 5;
  let attempts = 0;
  let totalText = "";

do {
  const totalZero = pageFixture.page.locator("//div[@class='flex flex-row justify-between mt-4']/h2");
   totalText = (await totalZero.textContent() || '');
  console.log(`Attempt ${attempts + 1}:`, JSON.stringify(totalText));
  if (totalText !== "Total: € 0") {
   const button = pageFixture.page.locator("//*[@id='__next']/div/div[4]/main/div/div[2]/button");
   await button.waitFor({ state: 'visible' });
   await button.scrollIntoViewIfNeeded();
   await button.click();
   await pageFixture.page.waitForTimeout(5000);
  }
  attempts++;
} while (attempts < maxAttempts && totalText !== "Total: € 0");
});

//user verifies the order history in the purchase history page
Given('user verifies the purchase history in my purchases tab', async function () {
   await pageFixture.page.locator("//a[text()='My purchases']").click();
   const purchaseHistoryText = pageFixture.page.locator('h1', { hasText: 'My purchase history' });
    await expect(purchaseHistoryText).toBeVisible();

    const purchasebeforeXpath= "//*[@id='__next']/div/div[4]/main/div/div/div[";
    const purchaseAfterXpath = "]/div/div[1]/h2";
    await pageFixture.page.waitForTimeout(20000); 
   const purchaseDetails = await pageFixture.page.locator("//*[@id='__next']/div/div[4]/main/div/div/div").count();
   console.log(purchaseDetails);
  for (let i = 1; i <= purchaseDetails; i++) { 
    const purchaseHistoryLocator = await pageFixture.page.locator(purchasebeforeXpath + i + purchaseAfterXpath);
    const purchaseHistoryList = await purchaseHistoryLocator.textContent();
    console.log(`Purchase History ${i}: ${purchaseHistoryList}`);
  }

});