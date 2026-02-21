@atomic @slice:pizza-config-size-toppings @capability:pizza-configuration @channel:web @channel:mobile
Feature: Pizza size and toppings selection

  Scenario: Configure a pizza with size and toppings
    Given an OmniPizza user views the pizza builder for "Margherita"
    When they select size "large"
    And they add toppings "mushrooms, olives, peppers"
    Then the system displays the updated unit price
    And the system shows the configured pizza summary

  Scenario: Change pizza size updates price
    Given an OmniPizza user has configured a "medium" pizza with "pepperoni"
    When they change the size to "family"
    Then the system recalculates and displays the new unit price
