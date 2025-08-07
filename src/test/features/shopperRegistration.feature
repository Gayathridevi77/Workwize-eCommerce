Feature: Shopper E2E tests

Background:
  Given User navigates to e-commerce application
  And User clicks on Register link

Scenario: Shopper registration is successful
  And User enters the Name as "name"
  And User enter the Email as "email"
  And user enters the Password as "password"
  And user enters the Password Confirmation as "confPassword"
  When user clicks on Register button
  Then Registration should be success
  And User performs Login operations
  And Shopper adds the items to cart
  And user views and lists all the products
  And user checkouts all items in the cart