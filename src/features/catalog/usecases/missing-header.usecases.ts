import {
  loginAction,
  fetchCatalogWithoutCountryAction,
  fetchCatalogWithCountryAction,
} from "../actions/catalog-missing-header.actions";

export interface AuthContext {
  token: string;
  username: string;
}

export interface ErrorResponse {
  status: number;
  body: any;
}

export async function authenticateUser(
  username: string
): Promise<AuthContext> {
  const response = await loginAction(username, "pizza123");
  return { token: response.access_token, username: response.username };
}

export async function requestCatalogWithoutCountry(
  auth: AuthContext
): Promise<ErrorResponse> {
  return fetchCatalogWithoutCountryAction(auth.token);
}

export async function requestCatalogWithInvalidCountry(
  auth: AuthContext,
  countryCode: string
): Promise<ErrorResponse> {
  return fetchCatalogWithCountryAction(auth.token, countryCode);
}

export function assertRejectedWithStatus(
  response: ErrorResponse,
  expectedStatus: number
): void {
  if (response.status !== expectedStatus) {
    throw new Error(
      `Expected status ${expectedStatus} but received ${response.status}`
    );
  }
}
