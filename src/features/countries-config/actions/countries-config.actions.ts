export interface AuthContext {
  token: string;
}

export interface CountryInfo {
  code: string;
  [key: string]: unknown;
}

export interface CountriesResult {
  status: number;
  body: CountryInfo[] | null;
}

export async function loginUser(username: string, password: string): Promise<AuthContext> {
  // TODO: Adapter — POST /api/auth/login { username, password } -> { token }
  throw new Error("Not implemented: loginUser adapter");
}

export async function fetchCountries(context: AuthContext): Promise<CountriesResult> {
  // TODO: Adapter — GET /api/countries with Authorization: Bearer <token>
  // Returns 200 CountryInfo[]
  throw new Error("Not implemented: fetchCountries adapter");
}
