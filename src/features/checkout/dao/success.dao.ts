// DAO: checkout/success — POST /api/checkout (success path)

export const CHECKOUT_ENDPOINT = "/api/checkout" as const;
export const CHECKOUT_METHOD = "POST" as const;

export type CountryCode = "MX" | "US" | "CH" | "JP";

export interface CartItem {
  pizza_id: string;
  quantity: number; // min: 1, max: 10
}

export interface CheckoutRequest {
  country_code: CountryCode;
  items: CartItem[];
  name: string;       // minLength: 2, maxLength: 100
  address: string;    // minLength: 5, maxLength: 200
  phone: string;      // minLength: 8, maxLength: 20
  colonia?: string | null;     // MX required
  propina?: number | null;     // MX optional, min: 0
  zip_code?: string | null;    // US required (5 digits)
  plz?: string | null;         // CH required
  prefectura?: string | null;  // JP required
}

export interface OrderSummary {
  order_id: string;
  subtotal: number;
  tax: number;
  tip: number;
  total: number;
  currency: string;
  currency_symbol: string;
  items: Record<string, unknown>[];
  timestamp: string; // ISO 8601 date-time
}

export const STATUS_OK = 200 as const;
