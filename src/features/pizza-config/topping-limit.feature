@atomic @slice:pizza-config-topping-limit @capability:pizza-configuration @channel:web @channel:mobile
Feature: Pizza topping limit enforcement

  Scenario: System prevents adding more than 10 toppings
    Given an OmniPizza user has selected 10 toppings on a pizza
    When they attempt to add an additional topping
    Then the system displays a topping limit message
    And the system does not add the extra topping

  Scenario: System allows exactly 10 toppings
    Given an OmniPizza user configures a pizza
    When they add exactly 10 toppings
    Then the system accepts all 10 toppings
    And the system disables further topping selection
