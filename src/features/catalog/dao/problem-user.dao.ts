// DAO: catalog/problem-user — GET /api/pizzas (problem_user anomalies: price=0, broken images)

export const PIZZAS_ENDPOINT = "/api/pizzas" as const;
export const PIZZAS_METHOD = "GET" as const;

export const HEADER_COUNTRY_CODE = "X-Country-Code" as const;

export interface Pizza {
  id: string;
  name: string;
  description: string;
  price: number;       // Expected: 0.0 for problem_user
  base_price: number;
  currency: string;
  currency_symbol: string;
  image: string;       // Expected: broken URL for problem_user
}

export interface PizzaResponse {
  pizzas: Pizza[];
  country_code: string;
  currency: string;
}

/** problem_user credentials */
export const PROBLEM_USER = "problem_user" as const;
export const PROBLEM_USER_PASSWORD = "pizza123" as const;
