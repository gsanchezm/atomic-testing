import { strict as assert } from "node:assert";
import {
  type CatalogContext,
  type CatalogResult,
  captureCatalogVisual,
  fetchCatalog,
  loginUser,
} from "../actions/catalog-market-pricing.actions";

const MARKET_CURRENCIES: Record<string, string> = {
  MX: "MXN",
  US: "USD",
  CH: "CHF",
  JP: "JPY",
};

export async function authenticateForCatalog(username: string): Promise<CatalogContext> {
  const { token } = await loginUser(username, "pizza123");
  return { token, countryCode: null };
}

export function setMarket(context: CatalogContext, market: string): CatalogContext {
  return { ...context, countryCode: market };
}

export async function viewCatalog(context: CatalogContext): Promise<CatalogResult> {
  return fetchCatalog(context);
}

export async function requestCatalogWithoutCountry(context: CatalogContext): Promise<CatalogResult> {
  return fetchCatalog({ ...context, countryCode: null });
}

export function verifyCurrencyPricing(result: CatalogResult, expectedCurrency: string): void {
  assert.equal(result.status, 200, `Expected 200 but got ${result.status}`);
  assert.ok(result.body?.pizzas, "Response should contain pizzas array");
  assert.ok(result.body.pizzas.length > 0, "Catalog should not be empty");
  for (const pizza of result.body.pizzas) {
    assert.equal(
      pizza.currency,
      expectedCurrency,
      `Pizza "${pizza.name}" has currency ${pizza.currency}, expected ${expectedCurrency}`
    );
  }
}

export async function verifyCatalogVisual(result: CatalogResult): Promise<void> {
  assert.equal(result.status, 200);
  // TODO: Compare captured screenshot against __visual__ baseline
  await captureCatalogVisual();
}

export function verifyMissingCountryCodeError(result: CatalogResult): void {
  assert.equal(result.status, 400, `Expected 400 but got ${result.status}`);
}
