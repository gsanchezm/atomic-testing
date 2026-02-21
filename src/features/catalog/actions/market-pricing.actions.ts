export interface CatalogContext {
  token: string;
  countryCode: string | null;
}

export interface PizzaItem {
  name: string;
  price: number;
  currency: string;
}

export interface CatalogResult {
  status: number;
  body: {
    pizzas?: PizzaItem[];
    error?: string;
  } | null;
}

export async function loginUser(username: string, password: string): Promise<{ token: string }> {
  // TODO: Adapter — POST /api/auth/login { username, password } -> { token }
  throw new Error("Not implemented: loginUser adapter");
}

export async function fetchCatalog(context: CatalogContext): Promise<CatalogResult> {
  // TODO: Adapter — GET /api/pizzas with Authorization: Bearer <token>
  // and X-Country-Code: <countryCode> header
  // Returns 200 PizzaResponse, 400 if missing X-Country-Code, 401
  throw new Error("Not implemented: fetchCatalog adapter");
}

export async function captureCatalogVisual(): Promise<Buffer> {
  // TODO: Adapter — capture visual screenshot of catalog container
  // Uses locator: catalogContainer from locators JSON
  throw new Error("Not implemented: captureCatalogVisual adapter");
}
