import { Given, When, Then } from "@cucumber/cucumber";
import {
  givenAuthenticatedUserWithCartInMarket,
  whenSubmitCheckoutWithoutField,
  thenValidationErrorForField,
  givenAuthenticatedApiUserWithCartInMarket,
  whenRequestCheckoutWithoutField,
  thenApiRespondsWithFieldError,
} from "../usecases/checkout-validation-fields.usecases";

Given(
  "an OmniPizza user is authenticated with a cart containing items in the {string} market",
  async function (market: string) {
    await givenAuthenticatedUserWithCartInMarket(this, market);
  }
);

When(
  "they submit checkout without the required {string} field",
  async function (requiredField: string) {
    await whenSubmitCheckoutWithoutField(this, requiredField);
  }
);

Then(
  "the system displays a validation error indicating {string} is required",
  async function (requiredField: string) {
    await thenValidationErrorForField(this, requiredField);
  }
);

Given(
  "an OmniPizza user is authenticated via API with a cart in the {string} market",
  async function (market: string) {
    await givenAuthenticatedApiUserWithCartInMarket(this, market);
  }
);

When(
  "they request checkout without the {string} field",
  async function (requiredField: string) {
    await whenRequestCheckoutWithoutField(this, requiredField);
  }
);

Then(
  "the system responds with status {int} and a field validation error",
  async function (statusCode: number) {
    await thenApiRespondsWithFieldError(this, statusCode);
  }
);
