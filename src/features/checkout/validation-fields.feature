@atomic @slice:checkout @capability:validation-fields
Feature: Checkout rejects missing or invalid country-specific fields

  Each market requires a unique address field for checkout.
  Submitting without the required field produces a validation error.

  @channel:web @channel:api
  Scenario Outline: Checkout fails when required country field is missing
    Given an OmniPizza user is authenticated with a cart containing items in the "<market>" market
    When they submit checkout without the required "<requiredField>" field
    Then the system displays a validation error indicating "<requiredField>" is required

    Examples:
      | market | requiredField |
      | MX     | colonia       |
      | US     | zip_code      |
      | CH     | plz           |
      | JP     | prefectura    |

  @channel:api
  Scenario Outline: API returns 400 or 422 when country-specific field is missing
    Given an OmniPizza user is authenticated via API with a cart in the "<market>" market
    When they request checkout without the "<requiredField>" field
    Then the system responds with status <statusCode> and a field validation error

    Examples:
      | market | requiredField | statusCode |
      | MX     | colonia       | 400        |
      | US     | zip_code      | 422        |
      | CH     | plz           | 400        |
      | JP     | prefectura    | 400        |
