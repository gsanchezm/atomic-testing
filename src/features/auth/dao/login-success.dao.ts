// DAO: auth/login-success — POST /api/auth/login (success path)

export const LOGIN_ENDPOINT = "/api/auth/login" as const;
export const LOGIN_METHOD = "POST" as const;

export interface LoginRequest {
  username: string; // minLength: 3, maxLength: 50
  password: string; // minLength: 6, maxLength: 100
}

export interface LoginResponse {
  access_token: string;
  token_type: string; // default: "bearer"
  username: string;
  behavior: string;
}
