// DAO: pizza-config/size-toppings — GET /api/pizzas (pizza configuration data)
// Pizza builder is client-side; upstream API provides catalog data

export const PIZZAS_ENDPOINT = "/api/pizzas" as const;
export const PIZZAS_METHOD = "GET" as const;

export const HEADER_COUNTRY_CODE = "X-Country-Code" as const;

export interface Pizza {
  id: string;
  name: string;
  description: string;
  price: number;
  base_price: number;
  currency: string;
  currency_symbol: string;
  image: string;
}

export interface PizzaResponse {
  pizzas: Pizza[];
  country_code: string;
  currency: string;
}

/** Size options (client-side, from PRD) */
export type PizzaSize = "small" | "medium" | "large" | "family";

/** Max toppings constraint (client-side) */
export const MAX_TOPPINGS = 10 as const;
