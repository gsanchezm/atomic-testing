@atomic @slice:checkout @capability:phone-validation
Feature: Phone validation on client and server

  The checkout form validates phone numbers both on the
  web client (regex blocks invalid characters) and on the
  API server (rejects phone outside 8-20 characters).

  @channel:web
  Scenario: Web client blocks invalid characters in phone field
    Given an OmniPizza user is on the checkout screen
    When they enter invalid characters into the phone field
    Then the system prevents the invalid characters from being accepted

  @channel:web
  Scenario: Web client rejects phone shorter than 8 characters
    Given an OmniPizza user is on the checkout screen
    When they enter a phone number with fewer than 8 digits
    Then the system displays a phone validation error

  @channel:api
  Scenario Outline: API rejects phone outside 8-20 character range
    Given an OmniPizza user is authenticated via API with a cart
    When they submit checkout with a phone of length <length>
    Then the system responds with status 422 indicating invalid phone

    Examples:
      | length |
      | 3      |
      | 7      |
      | 21     |
      | 25     |
