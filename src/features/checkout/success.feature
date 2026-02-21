@atomic @slice:checkout-success @capability:checkout @channel:web @channel:mobile @channel:api
Feature: Checkout - Successful order submission

  Scenario Outline: OmniPizza user completes checkout for market <market>
    Given an OmniPizza user is authenticated and has items in the cart for market "<market>"
    When they fill in the required checkout fields for "<market>"
    And they submit the order
    Then the system confirms the order with a success summary
    And the system displays the order total in "<currency>"

    Examples:
      | market | currency |
      | MX     | MXN      |
      | US     | USD      |
      | CH     | CHF      |
      | JP     | JPY      |
