// Tool-agnostic action interfaces for catalog-missing-header slice.
// Each function delegates to the platform adapter resolved at runtime.

export interface LoginResponse {
  access_token: string;
  token_type: string;
  username: string;
  behavior: string;
}

export async function loginAction(
  username: string,
  password: string
): Promise<LoginResponse> {
  // TODO: Adapter placeholder — delegates to API driver
  // POST /api/auth/login { username, password }
  throw new Error("loginAction: adapter not wired");
}

export async function fetchCatalogWithoutCountryAction(
  token: string
): Promise<any> {
  // TODO: Adapter placeholder — delegates to API driver
  // GET /api/pizzas
  // Headers: Authorization: Bearer <token>
  // Omit X-Country-Code header entirely
  throw new Error("fetchCatalogWithoutCountryAction: adapter not wired");
}

export async function fetchCatalogWithCountryAction(
  token: string,
  countryCode: string
): Promise<any> {
  // TODO: Adapter placeholder — delegates to API driver
  // GET /api/pizzas
  // Headers: Authorization: Bearer <token>, X-Country-Code: <countryCode>
  throw new Error("fetchCatalogWithCountryAction: adapter not wired");
}
