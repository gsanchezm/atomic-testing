import type { CheckoutValidationFieldsActions } from "../actions/checkout-validation-fields.actions";
import assert from "node:assert/strict";

function getActions(world: any): CheckoutValidationFieldsActions {
  return world.actions as CheckoutValidationFieldsActions;
}

export async function givenAuthenticatedUserWithCartInMarket(
  world: any,
  market: string
): Promise<void> {
  const actions = getActions(world);
  world.market = market;
  await actions.authenticateAndAddToCart(market);
}

export async function whenSubmitCheckoutWithoutField(
  world: any,
  requiredField: string
): Promise<void> {
  const actions = getActions(world);
  await actions.submitCheckoutWithoutField(requiredField);
}

export async function thenValidationErrorForField(
  world: any,
  requiredField: string
): Promise<void> {
  const actions = getActions(world);
  const errorText = await actions.getFieldValidationError();
  assert.ok(
    errorText.toLowerCase().includes(requiredField.toLowerCase()),
    `Expected validation error to mention "${requiredField}", got: "${errorText}"`
  );
}

export async function givenAuthenticatedApiUserWithCartInMarket(
  world: any,
  market: string
): Promise<void> {
  const actions = getActions(world);
  world.market = market;
  const result = await actions.apiAuthenticateAndAddToCart(market);
  world.token = result.token;
}

export async function whenRequestCheckoutWithoutField(
  world: any,
  requiredField: string
): Promise<void> {
  const actions = getActions(world);
  const response = await actions.apiSubmitCheckoutWithoutField(
    world.token,
    world.market,
    requiredField
  );
  world.apiResponse = response;
}

export async function thenApiRespondsWithFieldError(
  world: any,
  expectedStatus: number
): Promise<void> {
  assert.equal(
    world.apiResponse.status,
    expectedStatus,
    `Expected status ${expectedStatus}, got ${world.apiResponse.status}`
  );
}
