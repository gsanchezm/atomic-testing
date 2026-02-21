@atomic @slice:lang-toggle-ch @capability:language-switching @channel:web|mobile @market:CH
Feature: Language Toggle for Switzerland Market

  Users in the CH market can toggle between German and French languages,
  and the catalog content updates to reflect the selected language.

  Scenario: User switches from German to French
    Given an OmniPizza user is viewing the catalog in market "CH" with language "de"
    When they select the French language option
    Then the system updates the catalog content to French
    And the system displays the French language toggle as active

  Scenario: User switches from French to German
    Given an OmniPizza user is viewing the catalog in market "CH" with language "fr"
    When they select the German language option
    Then the system updates the catalog content to German
    And the system displays the German language toggle as active
