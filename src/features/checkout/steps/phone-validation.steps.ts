import { Given, When, Then } from "@cucumber/cucumber";
import {
  givenUserOnCheckoutScreen,
  whenEnterInvalidPhoneChars,
  thenInvalidCharsBlocked,
  whenEnterShortPhone,
  thenPhoneValidationErrorDisplayed,
  givenAuthenticatedApiUserWithCart,
  whenSubmitCheckoutWithPhoneLength,
  thenApiRejectsInvalidPhone,
} from "../usecases/checkout-phone-validation.usecases";

Given(
  "an OmniPizza user is on the checkout screen",
  async function () {
    await givenUserOnCheckoutScreen(this);
  }
);

When(
  "they enter invalid characters into the phone field",
  async function () {
    await whenEnterInvalidPhoneChars(this);
  }
);

Then(
  "the system prevents the invalid characters from being accepted",
  async function () {
    await thenInvalidCharsBlocked(this);
  }
);

When(
  "they enter a phone number with fewer than 8 digits",
  async function () {
    await whenEnterShortPhone(this);
  }
);

Then(
  "the system displays a phone validation error",
  async function () {
    await thenPhoneValidationErrorDisplayed(this);
  }
);

Given(
  "an OmniPizza user is authenticated via API with a cart",
  async function () {
    await givenAuthenticatedApiUserWithCart(this);
  }
);

When(
  "they submit checkout with a phone of length {int}",
  async function (length: number) {
    await whenSubmitCheckoutWithPhoneLength(this, length);
  }
);

Then(
  "the system responds with status {int} indicating invalid phone",
  async function (statusCode: number) {
    await thenApiRejectsInvalidPhone(this, statusCode);
  }
);
