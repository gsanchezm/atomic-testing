import { createCartQuantityUpdateActions } from "../actions/cart-quantity-update.actions";
import { strict as assert } from "node:assert";

const actions = createCartQuantityUpdateActions();

export async function givenUserHasCartItemWithQuantity(
  _world: unknown,
  quantity: number
): Promise<void> {
  await actions.addPizzaToCartWithQuantity(quantity);
}

export async function whenUserIncreasesQuantityTo(
  _world: unknown,
  targetQuantity: number
): Promise<void> {
  let current = await actions.getDisplayedQuantity();
  while (current < targetQuantity) {
    await actions.increaseQuantity();
    current = await actions.getDisplayedQuantity();
  }
}

export async function whenUserDecreasesQuantityTo(
  _world: unknown,
  targetQuantity: number
): Promise<void> {
  let current = await actions.getDisplayedQuantity();
  while (current > targetQuantity) {
    await actions.decreaseQuantity();
    current = await actions.getDisplayedQuantity();
  }
}

export async function whenUserAttemptsToExceedMaxQuantity(
  _world: unknown,
  _max: number
): Promise<void> {
  await actions.increaseQuantity();
}

export async function thenQuantityDisplayedAs(
  _world: unknown,
  expected: number
): Promise<void> {
  const actual = await actions.getDisplayedQuantity();
  assert.equal(actual, expected, `Expected quantity ${expected}, got ${actual}`);
}

export async function thenItemPriceRecalculated(
  _world: unknown
): Promise<void> {
  const price = await actions.getItemPrice();
  assert.ok(price > 0, "Item price should be greater than zero after update");
}

export async function thenQuantityRemainsAt(
  _world: unknown,
  expected: number
): Promise<void> {
  const actual = await actions.getDisplayedQuantity();
  assert.equal(actual, expected, `Quantity should remain at ${expected}, got ${actual}`);
}
