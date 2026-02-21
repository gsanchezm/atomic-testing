// DAO: checkout/error-user-chaos — POST /api/checkout (intermittent 500 for error_user)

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

/** error_user credentials */
export const ERROR_USER = "error_user" as const;
export const ERROR_USER_PASSWORD = "pizza123" as const;

export const STATUS_INTERNAL_ERROR = 500 as const;
