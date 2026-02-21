// DAO: auth/login-failure — POST /api/auth/login (error paths: 401, 403)

export const LOGIN_ENDPOINT = "/api/auth/login" as const;
export const LOGIN_METHOD = "POST" as const;

export interface LoginRequest {
  username: string; // minLength: 3, maxLength: 50
  password: string; // minLength: 6, maxLength: 100
}

export interface ValidationError {
  loc: (string | number)[];
  msg: string;
  type: string;
}

export interface HTTPValidationError {
  detail: ValidationError[];
}

/** Expected HTTP status codes for failure scenarios */
export const STATUS_INVALID_CREDENTIALS = 401 as const;
export const STATUS_LOCKED_OUT = 403 as const;
