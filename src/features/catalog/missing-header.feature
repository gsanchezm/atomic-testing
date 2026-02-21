@atomic @slice:catalog @capability:missing-header-guard @channel:api
Feature: Catalog request rejected without valid X-Country-Code header

  The catalog API requires a valid X-Country-Code header.
  Requests with a missing or invalid header receive a 400 response.

  Background:
    Given an OmniPizza user is authenticated as "standard_user"

  Scenario: Catalog request without X-Country-Code header returns 400
    When OmniPizza user requests the pizza catalog without a country code header
    Then the system rejects the request with status 400

  Scenario: Catalog request with invalid X-Country-Code header returns 400
    When OmniPizza user requests the pizza catalog with country code "INVALID"
    Then the system rejects the request with status 400
