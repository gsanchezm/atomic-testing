// Tool-agnostic action interfaces for catalog-problem-user slice.
// Each function delegates to the platform adapter resolved at runtime.

export interface LoginResponse {
  access_token: string;
  token_type: string;
  username: string;
  behavior: string;
}

export interface PizzaCardData {
  price: number;
  imageUrl: string;
}

export async function loginAction(
  username: string,
  password: string
): Promise<LoginResponse> {
  // TODO: Adapter placeholder — delegates to API driver
  // POST /api/auth/login { username, password }
  throw new Error("loginAction: adapter not wired");
}

export async function openCatalogAction(
  token: string,
  countryCode: string
): Promise<void> {
  // TODO: Adapter placeholder — delegates to Playwright/Appium/API driver
  // Web: navigate to catalog page, set country context
  // Mobile: navigate to catalog screen, set country context
  // API: GET /api/pizzas with headers Authorization + X-Country-Code
  throw new Error("openCatalogAction: adapter not wired");
}

export async function getPizzaCardsAction(): Promise<PizzaCardData[]> {
  // TODO: Adapter placeholder — delegates to Playwright/Appium/API driver
  // Web: query all pizzaCard elements, extract price text + image src
  // Mobile: query all pizza card elements, extract price + image
  // API: parse response body pizzas[] → map to { price, imageUrl }
  throw new Error("getPizzaCardsAction: adapter not wired");
}
