export interface CartAddRemoveActions {
  navigateToPizzaBuilder(): Promise<void>;
  configurePizza(size: string, toppings: string[]): Promise<void>;
  addToCart(): Promise<void>;
  navigateToCart(): Promise<void>;
  getCartItem(index: number): Promise<{ name: string; quantity: number; price: string; visible: boolean }>;
  getCartItemCount(): Promise<number>;
  removeCartItem(index: number): Promise<void>;
  updateCartItemQuantity(index: number, quantity: number): Promise<void>;
  getCartTotal(): Promise<{ total: string; visible: boolean }>;
}

// TODO: Implement PlaywrightCartAddRemoveActions adapter
// TODO: Implement AppiumCartAddRemoveActions adapter

export function createCartAddRemoveActions(
  _driver: unknown
): CartAddRemoveActions {
  // TODO: return platform-specific adapter based on driver type
  throw new Error('CartAddRemoveActions adapter not implemented');
}
