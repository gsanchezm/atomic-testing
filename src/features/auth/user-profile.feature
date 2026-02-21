@atomic @slice:auth-user-profile @capability:user-profile-retrieval @channel:api
Feature: User Profile Retrieval

  Authenticated users can retrieve their profile information via the API.

  Scenario: Authenticated user retrieves their profile
    Given an OmniPizza user is authenticated as "standard_user"
    When they request their user profile
    Then the system responds with profile data containing username "standard_user"
    And the system includes the user behavior and description

  Scenario: Unauthenticated request is rejected
    Given an OmniPizza user has no valid authentication token
    When they request their user profile
    Then the system responds with a 401 unauthorized error
