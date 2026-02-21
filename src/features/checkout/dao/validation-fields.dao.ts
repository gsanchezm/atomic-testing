// DAO: checkout/validation-fields — POST /api/checkout (400/422 for missing country fields)

export const CHECKOUT_ENDPOINT = "/api/checkout" as const;
export const CHECKOUT_METHOD = "POST" as const;

export type CountryCode = "MX" | "US" | "CH" | "JP";

export interface CartItem {
  pizza_id: string;
  quantity: number;
}

export interface CheckoutRequest {
  country_code: CountryCode;
  items: CartItem[];
  name: string;
  address: string;
  phone: string;
  colonia?: string | null;
  propina?: number | null;
  zip_code?: string | null;
  plz?: string | null;
  prefectura?: string | null;
}

/** Country-specific required fields mapping */
export const COUNTRY_REQUIRED_FIELDS: Record<CountryCode, string[]> = {
  MX: ["colonia"],
  US: ["zip_code"],
  CH: ["plz"],
  JP: ["prefectura"],
};

export interface ValidationError {
  loc: (string | number)[];
  msg: string;
  type: string;
}

export interface HTTPValidationError {
  detail: ValidationError[];
}

export const STATUS_BAD_REQUEST = 400 as const;
export const STATUS_VALIDATION_ERROR = 422 as const;
