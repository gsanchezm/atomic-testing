@atomic @slice:countries-config @capability:countries-listing @channel:api
Feature: Countries Configuration

  The system exposes available market countries and their configuration.

  Scenario: Authenticated user retrieves available countries
    Given an OmniPizza user is authenticated as "standard_user"
    When they request the list of available countries
    Then the system responds with a list of country configurations
    And the system includes entries for markets MX, US, CH, and JP
