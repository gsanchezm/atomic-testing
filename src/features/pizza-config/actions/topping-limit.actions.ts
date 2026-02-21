export interface PizzaConfigToppingLimitActions {
  navigateToPizzaBuilder(): Promise<void>;
  addToppings(count: number): Promise<void>;
  attemptToAddTopping(): Promise<void>;
  getToppingCount(): Promise<number>;
  isToppingLimitMessageVisible(): Promise<boolean>;
  isToppingSelectorDisabled(): Promise<boolean>;
}

// TODO: Implement PlaywrightPizzaConfigToppingLimitActions adapter
// TODO: Implement AppiumPizzaConfigToppingLimitActions adapter

export function createPizzaConfigToppingLimitActions(
  _driver: unknown
): PizzaConfigToppingLimitActions {
  // TODO: return platform-specific adapter based on driver type
  throw new Error('PizzaConfigToppingLimitActions adapter not implemented');
}
