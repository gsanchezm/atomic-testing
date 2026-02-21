export interface CartQuantityUpdateActions {
  addPizzaToCartWithQuantity(quantity: number): Promise<void>;
  getDisplayedQuantity(): Promise<number>;
  increaseQuantity(): Promise<void>;
  decreaseQuantity(): Promise<void>;
  getItemPrice(): Promise<number>;
}

export function createCartQuantityUpdateActions(): CartQuantityUpdateActions {
  return {
    async addPizzaToCartWithQuantity(_quantity: number): Promise<void> {
      // TODO: Implement per-driver adapter (playwright / appium / api)
      throw new Error("TODO: adapter not implemented");
    },

    async getDisplayedQuantity(): Promise<number> {
      // TODO: Implement per-driver adapter (playwright / appium / api)
      throw new Error("TODO: adapter not implemented");
    },

    async increaseQuantity(): Promise<void> {
      // TODO: Implement per-driver adapter (playwright / appium / api)
      throw new Error("TODO: adapter not implemented");
    },

    async decreaseQuantity(): Promise<void> {
      // TODO: Implement per-driver adapter (playwright / appium / api)
      throw new Error("TODO: adapter not implemented");
    },

    async getItemPrice(): Promise<number> {
      // TODO: Implement per-driver adapter (playwright / appium / api)
      throw new Error("TODO: adapter not implemented");
    },
  };
}
