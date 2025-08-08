import { Given, When, Then, setDefaultTimeout } from "@cucumber/cucumber"
import { expect } from "@playwright/test";
import { pageFixture } from "../../hooks/pageFixture.ts";
import data from "../../../.docker/test-data/testdata.json";

setDefaultTimeout(60*1000*4)

Given('User navigates to e-commerce application', async function () {
  await pageFixture.page.goto("http://localhost:9021/");
});

Given('User clicks on Register link', async function () {
  await pageFixture.page.locator("//a[text()='Register']").click();
});
      

Given('User enters the Name as {string}', async function (string) {
  await pageFixture.page.locator("//label[text()='Name']/following-sibling::input").waitFor({ state: 'attached' });
  await pageFixture.page.locator("//label[text()='Name']/following-sibling::input").fill(data.username);
});


Given('User enter the Email as {string}', async function (string) {
  this.generatedEmail = `user_${Math.random().toString(36).substring(2, 5)}@example.com`;
  await pageFixture.page.locator("//label[text()='Email']/following-sibling::input").waitFor({ state: 'attached' }); 
 await pageFixture.page.locator("//label[text()='Email']/following-sibling::input").fill(this.generatedEmail);
});

Given('user enters the Password as {string}', async function (password:string ) {
  await pageFixture.page.locator("//label[text()='Password']/following-sibling::input").fill(data.password);
});

Given('user enters the Password Confirmation as {string}', async function (confPassword:string) {
  await pageFixture.page.locator("//label[text()='Password confirmation']/following-sibling::input").fill(data.confPassword);   
});

Given('user clicks on supplier checkbox', async function () {
  await pageFixture.page.locator("//*[@id='__next']/div/div[4]/main/div/div/div[5]/div/div").click();
});

Given('user enters the Supplier Name as {string}', async function (supplierName:string) {
  await pageFixture.page.locator("//*[@id='__next']/div/div[4]/main/div/div[2]/div[1]/input").fill(data.supplierName);       
});

Given('user enters the Supplier Address as {string}', async function (supplierAddress:string) {
  await pageFixture.page.locator("//*[@id='__next']/div/div[4]/main/div/div[2]/div[2]/input").fill(data.supplierAddress);   
});
      

Given('user enters Supplier Description as {string}', async function (supplierDescription:string) {
  await pageFixture.page.locator("//*[@id='__next']/div/div[4]/main/div/div[2]/div[3]/input").fill(data.supplierDescription);
});

Given('user clicks on Register button', async function () {
  await pageFixture.page.locator("//button[text()='Register']").waitFor({ state: 'attached' });
    await pageFixture.page.locator("//button[text()='Register']").click();
  
});

Then('Registration should be success',{ timeout: 10000 }, async function () {
  await pageFixture.page.locator("//a[text()='Login']").waitFor({ state: 'attached' });
    await expect(pageFixture.page.locator('text=Login')).toBeVisible();
   await pageFixture.page.waitForTimeout(8000); 
    
});

Given('Supplier performs Login operations', async function () {
  await pageFixture.page.locator("//a[text()='Login']").click();
  await pageFixture.page.waitForTimeout(10000);  
  await pageFixture.page.locator("//*[@id='__next']/div/div[4]/main/div/div/div[1]/input").fill(this.generatedEmail);
  await pageFixture.page.locator("//*[@id='__next']/div/div[4]/main/div/div/div[2]/input").fill(data.password);
  await pageFixture.page.locator("//button[text()='Login']").click();
  await pageFixture.page.waitForTimeout(10000);         
});

Given('user creates a new item and adds the product', async function () { 
  await pageFixture.page.locator("//a[text()='Upload item']").click();
  await pageFixture.page.waitForTimeout(5000); 
  await pageFixture.page.locator("//*[@id='name']").fill(data.productName);
  await pageFixture.page.locator("//*[@id='price']").fill(data.price);
  await pageFixture.page.locator("//*[@id='imageUrl']").fill(data.imageurl);
  await pageFixture.page.locator("//*[@id='description']").fill(data.description);
  await pageFixture.page.waitForTimeout(10000); 
  await pageFixture.page.locator("//button[text()='Upload item']").waitFor({ state: 'attached' });
  await pageFixture.page.locator("//button[text()='Upload item']").click();
  await pageFixture.page.waitForTimeout(3000);
});

Given('user verifies if the item is uploaded successfully', async function () {

  const uploadedItemsHeader = pageFixture.page.locator("//h1[text()='Uploaded items']");
  const productTitle = pageFixture.page.locator(`//h2[text()='${data.productName}']`); 
  console.log(`Product "${data.productName}" is visible`);
  if (await uploadedItemsHeader.isVisible()) {
    console.log('Uploaded items section is visible');
  }
   await pageFixture.page.waitForTimeout(5000);
  if (await productTitle.isVisible()) {
      console.log(`Product "${data.productName}" is visible`);
    } else {
      throw new Error(`Product "${data.productName}" was not found on the page`);
    }
});