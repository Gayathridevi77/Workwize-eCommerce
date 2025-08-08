Feature: Shopper E2E tests

Background:
  Given User navigates to e-commerce application
  And User clicks on Register link

Scenario: Shopper registration is successful
  And User enters the shopper Name as "shoppername"
  And User enter the shopper Email
  And user enters the shopper Password as "shopperpassword"
  And user enters the shopper Password Confirmation as "shopperconfPassword"
  And user clicks on Register button for Shopper
  Then Shopper Registration should be success
  And Shopper performs Login operations
  And Shopper adds the items to cart
  And user views and lists all the products
  And user checkouts all items in the cart
  And user verifies the purchase history in my purchases tab