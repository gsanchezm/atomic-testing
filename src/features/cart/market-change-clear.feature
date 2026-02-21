@atomic @slice:cart-market-change-clear @capability:cart-market-clear
Feature: Cart - Clear cart on market change

  Scenario: OmniPizza user changes market and cart is emptied
    Given an OmniPizza user has items in the cart under market "MX"
    When they change the market to "US"
    Then the system empties the cart
    And the system displays a cart count of 0

  Scenario: OmniPizza user changes market back and cart remains empty
    Given an OmniPizza user had items in the cart under market "MX"
    And they previously changed the market to "US"
    When they change the market back to "MX"
    Then the system displays a cart count of 0
