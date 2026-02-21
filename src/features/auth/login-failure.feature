@atomic @slice:auth @capability:login-failure @channel:web @channel:mobile @channel:api
Feature: Authentication - Login rejection for invalid and locked-out users

  Background:
    Given the application is launched on the login screen

  Scenario: Login rejected with invalid credentials
    When an OmniPizza user submits invalid credentials
    Then the system rejects the login with a 401 status
    And the system displays an invalid credentials error message

  Scenario: Locked-out user is denied access
    When an OmniPizza user submits credentials for "locked_out_user"
    Then the system rejects the login with a 403 status
    And the system displays a locked account error message
