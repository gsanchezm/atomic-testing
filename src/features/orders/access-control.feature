@atomic @slice:orders-access-control @capability:order-access-control @channel:api
Feature: Orders Access Control — Enforce ownership on order detail

  Scenario Outline: Access control on order detail endpoint
    Given an OmniPizza user is authenticated as "standard_user"
    When they request order detail for "<order_type>" order
    Then the system responds with status <expected_status>

    Examples:
      | order_type | expected_status |
      | own        | 200             |
      | foreign    | 403             |
      | unknown    | 404             |
