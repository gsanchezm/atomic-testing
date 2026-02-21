@atomic @slice:catalog @capability:problem-user-anomaly @channel:web @channel:mobile @channel:api
Feature: Problem user receives mutated catalog data

  When problem_user is authenticated, the catalog returns anomalous data:
  all pizza prices are 0.0 and image URLs point to broken sources.

  Scenario: Problem user observes zero prices and broken images in catalog
    Given an OmniPizza user is authenticated as "problem_user"
    When they navigate to the catalog screen for country "US"
    Then the system displays all pizza prices as 0.0
    And the system displays broken image sources for all pizzas
