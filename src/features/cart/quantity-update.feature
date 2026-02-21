@atomic @slice:cart-quantity-update @capability:cart-quantity
Feature: Cart - Update item quantity

  Scenario: OmniPizza user increases item quantity in the cart
    Given an OmniPizza user has a pizza in the cart with quantity 1
    When they increase the item quantity to 5
    Then the system displays the updated quantity as 5
    And the system recalculates the item price accordingly

  Scenario: OmniPizza user decreases item quantity to minimum
    Given an OmniPizza user has a pizza in the cart with quantity 3
    When they decrease the item quantity to 1
    Then the system displays the updated quantity as 1
    And the system recalculates the item price accordingly

  Scenario: OmniPizza user cannot exceed maximum quantity
    Given an OmniPizza user has a pizza in the cart with quantity 10
    When they attempt to increase the item quantity beyond 10
    Then the system keeps the quantity at 10
