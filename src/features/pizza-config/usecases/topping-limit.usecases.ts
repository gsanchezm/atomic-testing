import { createPizzaConfigToppingLimitActions } from '../actions/pizza-config-topping-limit.actions';

const MAX_TOPPINGS = 10;

export async function givenUserHasSelectedMaxToppings(world: any) {
  const actions = createPizzaConfigToppingLimitActions(world.driver);
  await actions.navigateToPizzaBuilder();
  await actions.addToppings(MAX_TOPPINGS);
}

export async function givenUserConfiguresPizza(world: any) {
  const actions = createPizzaConfigToppingLimitActions(world.driver);
  await actions.navigateToPizzaBuilder();
}

export async function whenTheyAttemptToAddAdditionalTopping(world: any) {
  const actions = createPizzaConfigToppingLimitActions(world.driver);
  await actions.attemptToAddTopping();
}

export async function whenTheyAddExactlyMaxToppings(world: any) {
  const actions = createPizzaConfigToppingLimitActions(world.driver);
  await actions.addToppings(MAX_TOPPINGS);
}

export async function thenSystemDisplaysToppingLimitMessage(world: any) {
  const actions = createPizzaConfigToppingLimitActions(world.driver);
  const messageVisible = await actions.isToppingLimitMessageVisible();
  return { messageVisible };
}

export async function thenSystemDoesNotAddExtraTopping(world: any) {
  const actions = createPizzaConfigToppingLimitActions(world.driver);
  const toppingCount = await actions.getToppingCount();
  return { toppingCount };
}

export async function thenSystemAcceptsAllToppings(world: any) {
  const actions = createPizzaConfigToppingLimitActions(world.driver);
  const toppingCount = await actions.getToppingCount();
  return { toppingCount };
}

export async function thenSystemDisablesFurtherToppingSelection(world: any) {
  const actions = createPizzaConfigToppingLimitActions(world.driver);
  const selectionDisabled = await actions.isToppingSelectorDisabled();
  return { selectionDisabled };
}
