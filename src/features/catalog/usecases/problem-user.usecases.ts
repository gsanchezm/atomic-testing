import {
  loginAction,
  openCatalogAction,
  getPizzaCardsAction,
} from "../actions/catalog-problem-user.actions";

export interface AuthContext {
  token: string;
  username: string;
}

export interface PizzaCardData {
  price: number;
  imageUrl: string;
}

export interface CatalogResult {
  pizzas: PizzaCardData[];
}

export async function authenticateUser(
  username: string
): Promise<AuthContext> {
  const response = await loginAction(username, "pizza123");
  return { token: response.access_token, username: response.username };
}

export async function navigateToCatalog(
  auth: AuthContext,
  countryCode: string
): Promise<CatalogResult> {
  await openCatalogAction(auth.token, countryCode);
  const pizzas = await getPizzaCardsAction();
  return { pizzas };
}

export function assertAllPricesZero(
  result: CatalogResult,
  expectedPrice: number
): void {
  if (!result.pizzas || result.pizzas.length === 0) {
    throw new Error("No pizza cards found in catalog");
  }
  for (const pizza of result.pizzas) {
    if (pizza.price !== expectedPrice) {
      throw new Error(
        `Expected price ${expectedPrice} but found ${pizza.price}`
      );
    }
  }
}

export function assertAllImagesBroken(result: CatalogResult): void {
  if (!result.pizzas || result.pizzas.length === 0) {
    throw new Error("No pizza cards found in catalog");
  }
  for (const pizza of result.pizzas) {
    const url = pizza.imageUrl;
    const isBroken =
      !url ||
      url.trim() === "" ||
      url.includes("broken") ||
      url.includes("error") ||
      !url.startsWith("http");
    if (!isBroken) {
      throw new Error(`Expected broken image URL but found: ${url}`);
    }
  }
}
