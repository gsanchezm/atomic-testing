export interface CheckoutErrorUserChaosActions {
  authenticateAsErrorUser(): Promise<void>;
  addItemToCart(): Promise<void>;
  submitCheckout(): Promise<void>;
  getCheckoutErrorMessage(): Promise<string>;
  isRetryButtonVisible(): Promise<boolean>;
  apiAuthenticateAsErrorUser(): Promise<{ token: string }>;
  apiAddItemToCart(token: string): Promise<void>;
  apiSubmitCheckout(token: string): Promise<{ status: number; body: unknown }>;
}

// TODO: Implement Playwright adapter
export function createPlaywrightCheckoutErrorUserChaosActions(): CheckoutErrorUserChaosActions {
  return {
    async authenticateAsErrorUser() {
      throw new Error("TODO: Playwright adapter — authenticateAsErrorUser");
    },
    async addItemToCart() {
      throw new Error("TODO: Playwright adapter — addItemToCart");
    },
    async submitCheckout() {
      throw new Error("TODO: Playwright adapter — submitCheckout");
    },
    async getCheckoutErrorMessage() {
      throw new Error("TODO: Playwright adapter — getCheckoutErrorMessage");
    },
    async isRetryButtonVisible() {
      throw new Error("TODO: Playwright adapter — isRetryButtonVisible");
    },
    async apiAuthenticateAsErrorUser() {
      throw new Error("TODO: Playwright adapter — apiAuthenticateAsErrorUser");
    },
    async apiAddItemToCart(_token) {
      throw new Error("TODO: Playwright adapter — apiAddItemToCart");
    },
    async apiSubmitCheckout(_token) {
      throw new Error("TODO: Playwright adapter — apiSubmitCheckout");
    },
  };
}

// TODO: Implement API adapter
export function createApiCheckoutErrorUserChaosActions(): CheckoutErrorUserChaosActions {
  return {
    async authenticateAsErrorUser() {
      throw new Error("TODO: API adapter — authenticateAsErrorUser (not applicable)");
    },
    async addItemToCart() {
      throw new Error("TODO: API adapter — addItemToCart (not applicable)");
    },
    async submitCheckout() {
      throw new Error("TODO: API adapter — submitCheckout (not applicable)");
    },
    async getCheckoutErrorMessage() {
      throw new Error("TODO: API adapter — getCheckoutErrorMessage (not applicable)");
    },
    async isRetryButtonVisible() {
      throw new Error("TODO: API adapter — isRetryButtonVisible (not applicable)");
    },
    async apiAuthenticateAsErrorUser() {
      throw new Error("TODO: API adapter — apiAuthenticateAsErrorUser");
    },
    async apiAddItemToCart(_token) {
      throw new Error("TODO: API adapter — apiAddItemToCart");
    },
    async apiSubmitCheckout(_token) {
      throw new Error("TODO: API adapter — apiSubmitCheckout");
    },
  };
}
