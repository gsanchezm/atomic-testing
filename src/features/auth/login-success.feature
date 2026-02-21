@atomic @slice:auth @capability:login-success @channel:web @channel:mobile @channel:api
Feature: Authentication - Successful login with valid credentials

  Background:
    Given the application is launched on the login screen

  Scenario: Standard user authenticates with valid credentials
    When an OmniPizza user submits valid credentials for "standard_user"
    Then the system grants access with a bearer token
    And the system returns the username "standard_user" and behavior "standard"

  Scenario: Login screen matches visual baseline
    When an OmniPizza user views the login screen
    Then the system displays the login screen matching the visual baseline "auth-login-screen"
