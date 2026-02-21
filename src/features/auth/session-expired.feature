@atomic @slice:auth @capability:session-expired @channel:web @channel:api
Feature: Authentication - Auto-logout on expired or invalid JWT

  Background:
    Given a user session with an expired JWT token

  Scenario: Protected endpoint rejects expired token
    When an OmniPizza user requests a protected resource with the expired token
    Then the system rejects the request with a 401 status

  Scenario: Web client redirects to login on session expiry
    When an OmniPizza user navigates to a protected screen with an expired token
    Then the system clears the authentication state
    And the system redirects to the login screen
