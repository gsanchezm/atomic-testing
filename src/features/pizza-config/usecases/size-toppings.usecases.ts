import { createPizzaConfigSizeToppingsActions } from '../actions/pizza-config-size-toppings.actions';

export async function givenUserViewsPizzaBuilder(world: any, pizzaName: string) {
  const actions = createPizzaConfigSizeToppingsActions(world.driver);
  await actions.navigateToPizzaBuilder(pizzaName);
}

export async function givenUserHasConfiguredPizza(
  world: any,
  size: string,
  toppings: string
) {
  const actions = createPizzaConfigSizeToppingsActions(world.driver);
  await actions.navigateToPizzaBuilder('Margherita');
  await actions.selectSize(size);
  const toppingList = toppings.split(',').map((t) => t.trim());
  await actions.addToppings(toppingList);
}

export async function whenTheySelectSize(world: any, size: string) {
  const actions = createPizzaConfigSizeToppingsActions(world.driver);
  await actions.selectSize(size);
}

export async function whenTheyAddToppings(world: any, toppings: string) {
  const actions = createPizzaConfigSizeToppingsActions(world.driver);
  const toppingList = toppings.split(',').map((t) => t.trim());
  await actions.addToppings(toppingList);
}

export async function whenTheyChangeSize(world: any, size: string) {
  const actions = createPizzaConfigSizeToppingsActions(world.driver);
  await actions.selectSize(size);
}

export async function thenSystemDisplaysUnitPrice(world: any) {
  const actions = createPizzaConfigSizeToppingsActions(world.driver);
  const result = await actions.getUnitPrice();
  return { priceVisible: result.visible, price: result.price };
}

export async function thenSystemShowsConfiguredPizzaSummary(world: any) {
  const actions = createPizzaConfigSizeToppingsActions(world.driver);
  const result = await actions.getConfiguredPizzaSummary();
  return { summaryVisible: result.visible, size: result.size, toppings: result.toppings };
}
