import { Given, When, Then } from '@cucumber/cucumber';
import {
  givenUserHasConfiguredPizza,
  givenUserHasPizzaInCart,
  whenTheyAddPizzaToCart,
  whenTheyRemoveItemFromCart,
  whenTheyUpdateItemQuantity,
  thenSystemDisplaysCartItem,
  thenSystemUpdatesCartTotal,
  thenSystemRemovesItemFromCart,
  thenSystemUpdatesItemPrice,
} from '../usecases/cart-add-remove.usecases';

Given(
  'an OmniPizza user has configured a {string} pizza with {string}',
  async function (size: string, toppings: string) {
    await givenUserHasConfiguredPizza(this, size, toppings);
  }
);

Given('an OmniPizza user has a pizza in the cart', async function () {
  await givenUserHasPizzaInCart(this);
});

When('they add the pizza to the cart', async function () {
  await whenTheyAddPizzaToCart(this);
});

When('they remove the item from the cart', async function () {
  await whenTheyRemoveItemFromCart(this);
});

When(
  'they update the item quantity to {int}',
  async function (quantity: number) {
    await whenTheyUpdateItemQuantity(this, quantity);
  }
);

Then(
  'the system displays the item in the cart with correct quantity and price',
  async function () {
    const result = await thenSystemDisplaysCartItem(this);
    if (!result.itemVisible) throw new Error('Cart item not displayed');
  }
);

Then('the system updates the cart total', async function () {
  const result = await thenSystemUpdatesCartTotal(this);
  if (!result.totalVisible) throw new Error('Cart total not updated');
});

Then('the system removes the item from the cart list', async function () {
  const result = await thenSystemRemovesItemFromCart(this);
  if (!result.itemRemoved) throw new Error('Item was not removed from cart');
});

Then('the system recalculates the cart total', async function () {
  const result = await thenSystemUpdatesCartTotal(this);
  if (!result.totalVisible) throw new Error('Cart total not recalculated');
});

Then(
  'the system updates the item price based on the new quantity',
  async function () {
    const result = await thenSystemUpdatesItemPrice(this);
    if (!result.priceUpdated) throw new Error('Item price not updated');
  }
);
