// DAO: auth/user-profile — GET /api/auth/profile

export const PROFILE_ENDPOINT = "/api/auth/profile" as const;
export const PROFILE_METHOD = "GET" as const;

export interface UserProfile {
  username: string;
  behavior: string;
  description: string;
}

/** Expected HTTP status codes */
export const STATUS_OK = 200 as const;
export const STATUS_UNAUTHORIZED = 401 as const;
