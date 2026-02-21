export interface CheckoutPhoneValidationActions {
  navigateToCheckout(): Promise<void>;
  enterPhoneValue(value: string): Promise<void>;
  getPhoneFieldValue(): Promise<string>;
  getPhoneErrorMessage(): Promise<string | null>;
  apiAuthenticateAndAddToCart(): Promise<{ token: string }>;
  apiSubmitCheckoutWithPhone(
    token: string,
    phone: string
  ): Promise<{ status: number; body: unknown }>;
}

// TODO: Implement Playwright adapter
export function createPlaywrightCheckoutPhoneValidationActions(): CheckoutPhoneValidationActions {
  return {
    async navigateToCheckout() {
      throw new Error("TODO: Playwright adapter — navigateToCheckout");
    },
    async enterPhoneValue(_value) {
      throw new Error("TODO: Playwright adapter — enterPhoneValue");
    },
    async getPhoneFieldValue() {
      throw new Error("TODO: Playwright adapter — getPhoneFieldValue");
    },
    async getPhoneErrorMessage() {
      throw new Error("TODO: Playwright adapter — getPhoneErrorMessage");
    },
    async apiAuthenticateAndAddToCart() {
      throw new Error("TODO: Playwright adapter — apiAuthenticateAndAddToCart");
    },
    async apiSubmitCheckoutWithPhone(_token, _phone) {
      throw new Error("TODO: Playwright adapter — apiSubmitCheckoutWithPhone");
    },
  };
}

// TODO: Implement API adapter
export function createApiCheckoutPhoneValidationActions(): CheckoutPhoneValidationActions {
  return {
    async navigateToCheckout() {
      throw new Error("TODO: API adapter — navigateToCheckout (not applicable)");
    },
    async enterPhoneValue(_value) {
      throw new Error("TODO: API adapter — enterPhoneValue (not applicable)");
    },
    async getPhoneFieldValue() {
      throw new Error("TODO: API adapter — getPhoneFieldValue (not applicable)");
    },
    async getPhoneErrorMessage() {
      throw new Error("TODO: API adapter — getPhoneErrorMessage (not applicable)");
    },
    async apiAuthenticateAndAddToCart() {
      throw new Error("TODO: API adapter — apiAuthenticateAndAddToCart");
    },
    async apiSubmitCheckoutWithPhone(_token, _phone) {
      throw new Error("TODO: API adapter — apiSubmitCheckoutWithPhone");
    },
  };
}
