import { Given, When, Then } from "@cucumber/cucumber";
import {
  givenErrorUserAuthenticatedWithCart,
  whenSubmitCheckoutForm,
  thenErrorMessageWithRetryDisplayed,
  givenErrorUserAuthenticatedViaApiWithCart,
  whenSubmitCheckoutViaApiMultipleTimes,
  thenAtLeastOne500Response,
} from "../usecases/checkout-error-user-chaos.usecases";

Given(
  "an OmniPizza user is authenticated as error_user with items in the cart",
  async function () {
    await givenErrorUserAuthenticatedWithCart(this);
  }
);

When(
  "they submit the checkout form",
  async function () {
    await whenSubmitCheckoutForm(this);
  }
);

Then(
  "the system displays an error message with a retry option",
  async function () {
    await thenErrorMessageWithRetryDisplayed(this);
  }
);

Given(
  "an OmniPizza user is authenticated as error_user via API with a cart",
  async function () {
    await givenErrorUserAuthenticatedViaApiWithCart(this);
  }
);

When(
  "they submit checkout via API up to {int} times",
  async function (maxAttempts: number) {
    await whenSubmitCheckoutViaApiMultipleTimes(this, maxAttempts);
  }
);

Then(
  "the system returns at least one 500 response among the attempts",
  async function () {
    await thenAtLeastOne500Response(this);
  }
);
