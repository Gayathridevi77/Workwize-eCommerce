Feature: Supplier E2E tests

Background:
  Given User navigates to e-commerce application
  And User clicks on Register link

Scenario: Supplier registration is successful
  And User enters the Name as "name"
  And User enter the Email as "email"
  And user enters the Password as "password"
  And user enters the Password Confirmation as "confPassword"
  And user clicks on supplier checkbox
  And user enters the Supplier Name as "supplierName"
  And user enters the Supplier Address as "supplierAddress"
  And user enters Supplier Description as "supplierDescription"
  When user clicks on Register button
  Then Registration should be success
  And Supplier performs Login operations
  And user creates a new item and adds the product
  Then user verifies if the item is uploaded successfully
