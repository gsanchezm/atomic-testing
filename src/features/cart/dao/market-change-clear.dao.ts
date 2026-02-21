// DAO: cart/market-change-clear — Country change clears cart; upstream: GET /api/countries

export const COUNTRIES_ENDPOINT = "/api/countries" as const;
export const COUNTRIES_METHOD = "GET" as const;

export type CountryCode = "MX" | "US" | "CH" | "JP";

export interface CountryInfo {
  code: string;
  currency: string;
  currency_symbol: string;
  required_fields: string[];
  optional_fields: string[];
  tax_rate: number;
  languages: string[];
  decimal_places: number; // default: 2
}
