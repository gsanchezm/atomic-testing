export interface CheckoutValidationFieldsActions {
  authenticateAndAddToCart(market: string): Promise<void>;
  submitCheckoutWithoutField(requiredField: string): Promise<void>;
  getFieldValidationError(): Promise<string>;
  apiAuthenticateAndAddToCart(market: string): Promise<{ token: string }>;
  apiSubmitCheckoutWithoutField(
    token: string,
    market: string,
    requiredField: string
  ): Promise<{ status: number; body: unknown }>;
}

// TODO: Implement Playwright adapter
export function createPlaywrightCheckoutValidationFieldsActions(): CheckoutValidationFieldsActions {
  return {
    async authenticateAndAddToCart(_market) {
      throw new Error("TODO: Playwright adapter — authenticateAndAddToCart");
    },
    async submitCheckoutWithoutField(_requiredField) {
      throw new Error("TODO: Playwright adapter — submitCheckoutWithoutField");
    },
    async getFieldValidationError() {
      throw new Error("TODO: Playwright adapter — getFieldValidationError");
    },
    async apiAuthenticateAndAddToCart(_market) {
      throw new Error("TODO: Playwright adapter — apiAuthenticateAndAddToCart");
    },
    async apiSubmitCheckoutWithoutField(_token, _market, _requiredField) {
      throw new Error("TODO: Playwright adapter — apiSubmitCheckoutWithoutField");
    },
  };
}

// TODO: Implement API adapter
export function createApiCheckoutValidationFieldsActions(): CheckoutValidationFieldsActions {
  return {
    async authenticateAndAddToCart(_market) {
      throw new Error("TODO: API adapter — authenticateAndAddToCart");
    },
    async submitCheckoutWithoutField(_requiredField) {
      throw new Error("TODO: API adapter — submitCheckoutWithoutField");
    },
    async getFieldValidationError() {
      throw new Error("TODO: API adapter — getFieldValidationError");
    },
    async apiAuthenticateAndAddToCart(_market) {
      throw new Error("TODO: API adapter — apiAuthenticateAndAddToCart");
    },
    async apiSubmitCheckoutWithoutField(_token, _market, _requiredField) {
      throw new Error("TODO: API adapter — apiSubmitCheckoutWithoutField");
    },
  };
}
