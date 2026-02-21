export interface CartMarketChangeClearActions {
  addItemToCart(): Promise<void>;
  selectMarket(marketCode: string): Promise<void>;
  getCartItemCount(): Promise<number>;
  getCartBadgeCount(): Promise<number>;
}

export function createCartMarketChangeClearActions(): CartMarketChangeClearActions {
  return {
    async addItemToCart(): Promise<void> {
      // TODO: Implement per-driver adapter (playwright / appium / api)
      throw new Error("TODO: adapter not implemented");
    },

    async selectMarket(_marketCode: string): Promise<void> {
      // TODO: Implement per-driver adapter (playwright / appium / api)
      throw new Error("TODO: adapter not implemented");
    },

    async getCartItemCount(): Promise<number> {
      // TODO: Implement per-driver adapter (playwright / appium / api)
      throw new Error("TODO: adapter not implemented");
    },

    async getCartBadgeCount(): Promise<number> {
      // TODO: Implement per-driver adapter (playwright / appium / api)
      throw new Error("TODO: adapter not implemented");
    },
  };
}
