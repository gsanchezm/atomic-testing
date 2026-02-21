import { createCartMarketChangeClearActions } from "../actions/cart-market-change-clear.actions";
import { strict as assert } from "node:assert";

const actions = createCartMarketChangeClearActions();

export async function givenUserHasItemsInCartUnderMarket(
  _world: unknown,
  market: string
): Promise<void> {
  await actions.selectMarket(market);
  await actions.addItemToCart();
  const count = await actions.getCartItemCount();
  assert.ok(count > 0, "Cart should have at least one item before market change");
}

export async function givenUserPreviouslyChangedMarket(
  _world: unknown,
  market: string
): Promise<void> {
  await actions.selectMarket(market);
}

export async function whenUserChangesMarketTo(
  _world: unknown,
  market: string
): Promise<void> {
  await actions.selectMarket(market);
}

export async function thenCartIsEmpty(_world: unknown): Promise<void> {
  const count = await actions.getCartItemCount();
  assert.equal(count, 0, "Cart should be empty after market change");
}

export async function thenCartCountIs(
  _world: unknown,
  expected: number
): Promise<void> {
  const actual = await actions.getCartBadgeCount();
  assert.equal(actual, expected, `Expected cart badge count ${expected}, got ${actual}`);
}
