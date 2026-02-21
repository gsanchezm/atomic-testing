// DAO: catalog/localization — GET /api/pizzas (language-specific content)

export const PIZZAS_ENDPOINT = "/api/pizzas" as const;
export const PIZZAS_METHOD = "GET" as const;

export const HEADER_COUNTRY_CODE = "X-Country-Code" as const;
export const HEADER_LANGUAGE = "X-Language" as const;

export type SupportedLanguage = "en" | "es" | "de" | "fr" | "ja";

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
