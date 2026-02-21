// DAO: lang/toggle-ch — GET /api/pizzas (language toggle DE/FR for Switzerland)

export const PIZZAS_ENDPOINT = "/api/pizzas" as const;
export const PIZZAS_METHOD = "GET" as const;

export const HEADER_COUNTRY_CODE = "X-Country-Code" as const;
export const HEADER_LANGUAGE = "X-Language" as const;

/** Switzerland-specific languages */
export type SwitzerlandLanguage = "de" | "fr";
export const COUNTRY_CH = "CH" as const;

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
