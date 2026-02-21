// DAO: catalog/market-pricing — GET /api/pizzas (market-specific pricing)

export const PIZZAS_ENDPOINT = "/api/pizzas" as const;
export const PIZZAS_METHOD = "GET" as const;

export const HEADER_COUNTRY_CODE = "X-Country-Code" as const;
export const HEADER_LANGUAGE = "X-Language" as const;

export type CountryCode = "MX" | "US" | "CH" | "JP";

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

export const STATUS_OK = 200 as const;
export const STATUS_BAD_REQUEST = 400 as const;
export const STATUS_UNAUTHORIZED = 401 as const;
