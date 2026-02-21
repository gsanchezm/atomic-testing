export interface PizzaConfigSizeToppingsActions {
  navigateToPizzaBuilder(pizzaName: string): Promise<void>;
  selectSize(size: string): Promise<void>;
  addToppings(toppings: string[]): Promise<void>;
  getUnitPrice(): Promise<{ price: string; visible: boolean }>;
  getConfiguredPizzaSummary(): Promise<{ size: string; toppings: string[]; visible: boolean }>;
}

// TODO: Implement PlaywrightPizzaConfigSizeToppingsActions adapter
// TODO: Implement AppiumPizzaConfigSizeToppingsActions adapter

export function createPizzaConfigSizeToppingsActions(
  _driver: unknown
): PizzaConfigSizeToppingsActions {
  // TODO: return platform-specific adapter based on driver type
  throw new Error('PizzaConfigSizeToppingsActions adapter not implemented');
}
