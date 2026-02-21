@atomic @slice:checkout @capability:chaos-error-user
Feature: Checkout intermittent failure for error_user persona

  The error_user persona triggers intermittent 500 errors
  during checkout. The system should surface a retryable
  failure message on the UI and return 500 via the API.

  @channel:web
  Scenario: Checkout displays retryable error for error_user
    Given an OmniPizza user is authenticated as error_user with items in the cart
    When they submit the checkout form
    Then the system displays an error message with a retry option

  @channel:api
  Scenario: API returns 500 intermittently for error_user checkout
    Given an OmniPizza user is authenticated as error_user via API with a cart
    When they submit checkout via API up to 5 times
    Then the system returns at least one 500 response among the attempts
