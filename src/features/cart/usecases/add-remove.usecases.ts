import { createCartAddRemoveActions } from '../actions/cart-add-remove.actions';

export async function givenUserHasConfiguredPizza(
  world: any,
  size: string,
  toppings: string
) {
  const actions = createCartAddRemoveActions(world.driver);
  await actions.navigateToPizzaBuilder();
  const toppingList = toppings.split(',').map((t) => t.trim());
  await actions.configurePizza(size, toppingList);
}

export async function givenUserHasPizzaInCart(world: any) {
  const actions = createCartAddRemoveActions(world.driver);
  await actions.navigateToPizzaBuilder();
  await actions.configurePizza('medium', ['pepperoni']);
  await actions.addToCart();
  await actions.navigateToCart();
}

export async function whenTheyAddPizzaToCart(world: any) {
  const actions = createCartAddRemoveActions(world.driver);
  await actions.addToCart();
  await actions.navigateToCart();
}

export async function whenTheyRemoveItemFromCart(world: any) {
  const actions = createCartAddRemoveActions(world.driver);
  await actions.removeCartItem(0);
}

export async function whenTheyUpdateItemQuantity(world: any, quantity: number) {
  const actions = createCartAddRemoveActions(world.driver);
  await actions.updateCartItemQuantity(0, quantity);
}

export async function thenSystemDisplaysCartItem(world: any) {
  const actions = createCartAddRemoveActions(world.driver);
  const item = await actions.getCartItem(0);
  return { itemVisible: item.visible, quantity: item.quantity, price: item.price };
}

export async function thenSystemUpdatesCartTotal(world: any) {
  const actions = createCartAddRemoveActions(world.driver);
  const total = await actions.getCartTotal();
  return { totalVisible: total.visible, total: total.total };
}

export async function thenSystemRemovesItemFromCart(world: any) {
  const actions = createCartAddRemoveActions(world.driver);
  const count = await actions.getCartItemCount();
  return { itemRemoved: count === 0 };
}

export async function thenSystemUpdatesItemPrice(world: any) {
  const actions = createCartAddRemoveActions(world.driver);
  const item = await actions.getCartItem(0);
  return { priceUpdated: item.visible, price: item.price };
}
