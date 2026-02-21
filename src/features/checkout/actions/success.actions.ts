export interface CheckoutFormData {
  name: string;
  address: string;
  phone: string;
  colonia?: string;
  propina?: number;
  zipCode?: string;
  plz?: string;
  prefectura?: string;
}

export interface OrderResult {
  orderId: string;
  total: number;
  currency: string;
  success: boolean;
}

export interface CheckoutSuccessActions {
  authenticateUser(username: string, password: string): Promise<void>;
  addItemToCart(): Promise<void>;
  selectMarket(marketCode: string): Promise<void>;
  fillCheckoutForm(data: CheckoutFormData): Promise<void>;
  submitOrder(): Promise<void>;
  getOrderResult(): Promise<OrderResult>;
  isOrderSuccessVisible(): Promise<boolean>;
  getDisplayedCurrency(): Promise<string>;
}

export function createCheckoutSuccessActions(): CheckoutSuccessActions {
  return {
    async authenticateUser(
      _username: string,
      _password: string
    ): Promise<void> {
      // TODO: Implement per-driver adapter (playwright / appium / api)
      throw new Error("TODO: adapter not implemented");
    },

    async addItemToCart(): Promise<void> {
      // TODO: Implement per-driver adapter (playwright / appium / api)
      throw new Error("TODO: adapter not implemented");
    },

    async selectMarket(_marketCode: string): Promise<void> {
      // TODO: Implement per-driver adapter (playwright / appium / api)
      throw new Error("TODO: adapter not implemented");
    },

    async fillCheckoutForm(_data: CheckoutFormData): Promise<void> {
      // TODO: Implement per-driver adapter (playwright / appium / api)
      throw new Error("TODO: adapter not implemented");
    },

    async submitOrder(): Promise<void> {
      // TODO: Implement per-driver adapter (playwright / appium / api)
      throw new Error("TODO: adapter not implemented");
    },

    async getOrderResult(): Promise<OrderResult> {
      // TODO: Implement per-driver adapter (playwright / appium / api)
      throw new Error("TODO: adapter not implemented");
    },

    async isOrderSuccessVisible(): Promise<boolean> {
      // TODO: Implement per-driver adapter (playwright / appium / api)
      throw new Error("TODO: adapter not implemented");
    },

    async getDisplayedCurrency(): Promise<string> {
      // TODO: Implement per-driver adapter (playwright / appium / api)
      throw new Error("TODO: adapter not implemented");
    },
  };
}
