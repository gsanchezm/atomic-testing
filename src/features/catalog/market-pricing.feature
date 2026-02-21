@atomic @slice:catalog-market-pricing @capability:market-price-display @channel:web|mobile|api
Feature: Catalog Market Pricing

  Pizza catalog displays prices in the correct currency for the selected market.

  Scenario: Catalog shows prices in market currency
    Given an OmniPizza user is authenticated as "standard_user"
    And the selected market is "MX"
    When they view the pizza catalog
    Then the system displays pizza prices in MXN currency
    And the system renders the catalog pricing correctly

  Scenario: Catalog request without country header is rejected
    Given an OmniPizza user is authenticated as "standard_user"
    When they request the catalog without a country code
    Then the system responds with a 400 missing country code error
