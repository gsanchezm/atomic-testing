import {
  loginAction,
  fetchCatalogAction,
} from "../actions/catalog-localization.actions";

export interface AuthContext {
  token: string;
  username: string;
}

export interface CatalogResponse {
  pizzas: Array<{
    id: string;
    name: string;
    description: string;
    price: number;
    currency: string;
  }>;
  country_code: string;
  currency: string;
}

export async function authenticateUser(
  username: string
): Promise<AuthContext> {
  const response = await loginAction(username, "pizza123");
  return { token: response.access_token, username: response.username };
}

export async function requestCatalogWithLanguage(
  auth: AuthContext,
  countryCode: string,
  language: string
): Promise<CatalogResponse> {
  return fetchCatalogAction(auth.token, countryCode, language);
}

export function assertCatalogLanguage(
  catalog: CatalogResponse,
  language: string
): void {
  if (!catalog.pizzas || catalog.pizzas.length === 0) {
    throw new Error("Catalog returned no pizzas");
  }
  for (const pizza of catalog.pizzas) {
    if (!pizza.name || pizza.name.trim() === "") {
      throw new Error(
        `Pizza ${pizza.id} has empty name for language ${language}`
      );
    }
    if (!pizza.description || pizza.description.trim() === "") {
      throw new Error(
        `Pizza ${pizza.id} has empty description for language ${language}`
      );
    }
  }
}
