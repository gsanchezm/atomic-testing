import {
  createCheckoutSuccessActions,
  type CheckoutFormData,
} from "../actions/checkout-success.actions";
import { strict as assert } from "node:assert";

const actions = createCheckoutSuccessActions();

const MARKET_CHECKOUT_DATA: Record<string, CheckoutFormData> = {
  MX: {
    name: "Test User MX",
    address: "Av. Reforma 123, CDMX",
    phone: "5512345678",
    colonia: "Juárez",
    propina: 20,
  },
  US: {
    name: "Test User US",
    address: "123 Main St, New York",
    phone: "2125551234",
    zipCode: "10001",
  },
  CH: {
    name: "Test User CH",
    address: "Bahnhofstrasse 1, Zürich",
    phone: "0441234567",
    plz: "8001",
  },
  JP: {
    name: "Test User JP",
    address: "1-1-1 Shibuya, Tokyo",
    phone: "0312345678",
    prefectura: "Tokyo",
  },
};

export async function givenAuthenticatedUserWithCartForMarket(
  _world: unknown,
  market: string
): Promise<void> {
  await actions.authenticateUser("standard_user", "pizza123");
  await actions.selectMarket(market);
  await actions.addItemToCart();
}

export async function whenUserFillsCheckoutFieldsForMarket(
  _world: unknown,
  market: string
): Promise<void> {
  const formData = MARKET_CHECKOUT_DATA[market];
  assert.ok(formData, `No checkout test data defined for market: ${market}`);
  await actions.fillCheckoutForm(formData);
}

export async function whenUserSubmitsOrder(_world: unknown): Promise<void> {
  await actions.submitOrder();
}

export async function thenOrderConfirmedWithSuccessSummary(
  _world: unknown
): Promise<void> {
  const visible = await actions.isOrderSuccessVisible();
  assert.ok(visible, "Order success container should be visible");
  const result = await actions.getOrderResult();
  assert.ok(result.success, "Order should be marked as successful");
  assert.ok(result.orderId, "Order should have an order ID");
  assert.ok(result.total > 0, "Order total should be greater than zero");
}

export async function thenOrderTotalDisplayedInCurrency(
  _world: unknown,
  currency: string
): Promise<void> {
  const displayed = await actions.getDisplayedCurrency();
  assert.equal(
    displayed,
    currency,
    `Expected currency ${currency}, got ${displayed}`
  );
}
