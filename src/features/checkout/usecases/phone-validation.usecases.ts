import type { CheckoutPhoneValidationActions } from "../actions/checkout-phone-validation.actions";
import assert from "node:assert/strict";

function getActions(world: any): CheckoutPhoneValidationActions {
  return world.actions as CheckoutPhoneValidationActions;
}

export async function givenUserOnCheckoutScreen(world: any): Promise<void> {
  const actions = getActions(world);
  await actions.navigateToCheckout();
}

export async function whenEnterInvalidPhoneChars(world: any): Promise<void> {
  const actions = getActions(world);
  await actions.enterPhoneValue("abc!@#$%");
}

export async function thenInvalidCharsBlocked(world: any): Promise<void> {
  const actions = getActions(world);
  const currentValue = await actions.getPhoneFieldValue();
  const hasInvalidChars = /[^0-9+\-() ]/.test(currentValue);
  assert.ok(
    !hasInvalidChars,
    `Expected phone field to block invalid characters, but got: "${currentValue}"`
  );
}

export async function whenEnterShortPhone(world: any): Promise<void> {
  const actions = getActions(world);
  await actions.enterPhoneValue("12345");
}

export async function thenPhoneValidationErrorDisplayed(
  world: any
): Promise<void> {
  const actions = getActions(world);
  const errorMessage = await actions.getPhoneErrorMessage();
  assert.ok(
    errorMessage !== null && errorMessage.length > 0,
    "Expected a phone validation error message to be displayed"
  );
}

export async function givenAuthenticatedApiUserWithCart(
  world: any
): Promise<void> {
  const actions = getActions(world);
  const result = await actions.apiAuthenticateAndAddToCart();
  world.token = result.token;
}

export async function whenSubmitCheckoutWithPhoneLength(
  world: any,
  length: number
): Promise<void> {
  const actions = getActions(world);
  const phone = "1".repeat(length);
  const response = await actions.apiSubmitCheckoutWithPhone(world.token, phone);
  world.apiResponse = response;
}

export async function thenApiRejectsInvalidPhone(
  world: any,
  expectedStatus: number
): Promise<void> {
  assert.equal(
    world.apiResponse.status,
    expectedStatus,
    `Expected status ${expectedStatus}, got ${world.apiResponse.status}`
  );
}
