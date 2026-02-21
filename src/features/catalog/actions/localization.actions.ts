// Tool-agnostic action interfaces for catalog-localization slice.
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

export async function fetchCatalogAction(
  token: string,
  countryCode: string,
  language: string
): Promise<any> {
  // TODO: Adapter placeholder — delegates to API driver
  // GET /api/pizzas
  // Headers: Authorization: Bearer <token>, X-Country-Code: <countryCode>, X-Language: <language>
  throw new Error("fetchCatalogAction: adapter not wired");
}
