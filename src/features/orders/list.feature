@atomic @slice:orders-list @capability:order-history @channel:api
Feature: Orders List — Retrieve authenticated user orders

  Scenario: Authenticated user retrieves their order list
    Given an OmniPizza user is authenticated as "standard_user"
    When they request their order list
    Then the system responds with status 200
    And the system returns only orders belonging to the authenticated user

  Scenario: Unauthenticated request is rejected
    Given an OmniPizza user is not authenticated
    When they request the order list without credentials
    Then the system responds with status 401
