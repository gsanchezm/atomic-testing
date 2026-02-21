export interface AuthContext {
  token: string | null;
  authenticated: boolean;
}

export interface ProfileResult {
  status: number;
  body: {
    username?: string;
    behavior?: string;
    description?: string;
  } | null;
}

export async function loginUser(username: string, password: string): Promise<AuthContext> {
  // TODO: Adapter — POST /api/auth/login { username, password } -> { token }
  throw new Error("Not implemented: loginUser adapter");
}

export async function fetchProfile(context: AuthContext): Promise<ProfileResult> {
  // TODO: Adapter — GET /api/auth/profile with Authorization: Bearer <token>
  // Returns 200 { username, behavior, description } or 401
  throw new Error("Not implemented: fetchProfile adapter");
}
