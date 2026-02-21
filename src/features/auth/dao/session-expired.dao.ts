// DAO: auth/session-expired — GET /api/auth/profile, GET /api/pizzas (401 on expired token)

export const PROFILE_ENDPOINT = "/api/auth/profile" as const;
export const PROFILE_METHOD = "GET" as const;

export const PIZZAS_ENDPOINT = "/api/pizzas" as const;
export const PIZZAS_METHOD = "GET" as const;

export interface UserProfile {
  username: string;
  behavior: string;
  description: string;
}

/** Expected HTTP status for expired/invalid JWT */
export const STATUS_UNAUTHORIZED = 401 as const;
