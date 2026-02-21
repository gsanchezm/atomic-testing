// DAO: cart/add-remove — Cart is client-side state; upstream: GET /api/pizzas for catalog data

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

export interface CartItem {
  pizza_id: string;
  quantity: number; // min: 1, max: 10
}
