@atomic @slice:cart-add-remove @capability:cart-management @channel:web @channel:mobile
Feature: Cart add and remove items

  Scenario: Add a configured pizza to the cart
    Given an OmniPizza user has configured a "medium" pizza with "pepperoni, mushrooms"
    When they add the pizza to the cart
    Then the system displays the item in the cart with correct quantity and price
    And the system updates the cart total

  Scenario: Remove an item from the cart
    Given an OmniPizza user has a pizza in the cart
    When they remove the item from the cart
    Then the system removes the item from the cart list
    And the system recalculates the cart total

  Scenario: Update item quantity in the cart
    Given an OmniPizza user has a pizza in the cart
    When they update the item quantity to 3
    Then the system updates the item price based on the new quantity
    And the system recalculates the cart total
