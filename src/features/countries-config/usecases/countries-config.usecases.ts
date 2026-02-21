import { strict as assert } from "node:assert";
import {
  type AuthContext,
  type CountriesResult,
  fetchCountries,
  loginUser,
} from "../actions/countries-config.actions";

export async function authenticateForCountries(username: string): Promise<AuthContext> {
  return loginUser(username, "pizza123");
}

export async function requestCountries(context: AuthContext): Promise<CountriesResult> {
  return fetchCountries(context);
}

export function verifyCountryList(result: CountriesResult): void {
  assert.equal(result.status, 200, `Expected 200 but got ${result.status}`);
  assert.ok(Array.isArray(result.body), "Response should be an array");
  assert.ok(result.body.length > 0, "Country list should not be empty");
}

export function verifyExpectedMarkets(result: CountriesResult, expectedCodes: string[]): void {
  assert.ok(result.body, "Response body should not be null");
  const codes = result.body.map((c) => c.code);
  for (const expected of expectedCodes) {
    assert.ok(codes.includes(expected), `Missing expected market: ${expected}`);
  }
}
