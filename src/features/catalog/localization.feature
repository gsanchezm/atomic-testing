@atomic @slice:catalog @capability:localization @channel:api
Feature: Pizza catalog localization by language

  The catalog API returns pizza names and descriptions translated
  according to the X-Language header value.

  Background:
    Given an OmniPizza user is authenticated as "standard_user"

  @lang:en @lang:es @lang:de @lang:fr @lang:ja
  Scenario Outline: Catalog returns translated content for supported languages
    When OmniPizza user requests the pizza catalog for country "US" with language "<language>"
    Then the system returns pizza names and descriptions in "<language>"

    Examples:
      | language |
      | en       |
      | es       |
      | de       |
      | fr       |
      | ja       |
