import type { CheckoutErrorUserChaosActions } from "../actions/checkout-error-user-chaos.actions";
import assert from "node:assert/strict";

function getActions(world: any): CheckoutErrorUserChaosActions {
  return world.actions as CheckoutErrorUserChaosActions;
}

export async function givenErrorUserAuthenticatedWithCart(
  world: any
): Promise<void> {
  const actions = getActions(world);
  await actions.authenticateAsErrorUser();
  await actions.addItemToCart();
}

export async function whenSubmitCheckoutForm(world: any): Promise<void> {
  const actions = getActions(world);
  await actions.submitCheckout();
}

export async function thenErrorMessageWithRetryDisplayed(
  world: any
): Promise<void> {
  const actions = getActions(world);
  const errorMessage = await actions.getCheckoutErrorMessage();
  assert.ok(
    errorMessage.length > 0,
    "Expected a checkout error message to be displayed"
  );
  const retryVisible = await actions.isRetryButtonVisible();
  assert.ok(retryVisible, "Expected retry button to be visible after checkout error");
}

export async function givenErrorUserAuthenticatedViaApiWithCart(
  world: any
): Promise<void> {
  const actions = getActions(world);
  const result = await actions.apiAuthenticateAsErrorUser();
  world.token = result.token;
  await actions.apiAddItemToCart(world.token);
}

export async function whenSubmitCheckoutViaApiMultipleTimes(
  world: any,
  maxAttempts: number
): Promise<void> {
  const actions = getActions(world);
  const responses: Array<{ status: number; body: unknown }> = [];
  for (let i = 0; i < maxAttempts; i++) {
    const response = await actions.apiSubmitCheckout(world.token);
    responses.push(response);
    if (response.status === 500) break;
  }
  world.checkoutResponses = responses;
}

export async function thenAtLeastOne500Response(world: any): Promise<void> {
  const responses = world.checkoutResponses as Array<{ status: number }>;
  const has500 = responses.some((r) => r.status === 500);
  assert.ok(
    has500,
    `Expected at least one 500 response from error_user checkout, got statuses: [${responses.map((r) => r.status).join(", ")}]`
  );
}
