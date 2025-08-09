# Playwright + TypeScript + Cucumber BDD Test Setup

This project uses **Playwright** for browser automation, **TypeScript** as the language, and **Cucumber** to write BDD-style tests.

## Prerequisites

- Node.js (v14 or newer recommended)-> v22
  
- npm (comes with Node.js)
  
## Installation
### Clone the repository:

   git clone “https://github.com/Gayathridevi77/Workwize-eCommerce.git”
   
   cd your-repo-folder
### Install the dependencies:
   npm install -D @playwright/test
   
   npx playwright install

   npm install --save -dev@cucumber/cucumber

   npm install -D typescript

   Configure tsconfig.json file and cucumber.json file in your project root
   
### Running Tests
   
   Run the tests with: npm test

### Project Structure

├── Manual Test Plan

├── src
     │   ├── hooks
     │   └── test     
              ├── features               
              ├── Steps  
              
├──cucumber.json            
├── package.json            
├── tsconfig.json           
├── README.md


