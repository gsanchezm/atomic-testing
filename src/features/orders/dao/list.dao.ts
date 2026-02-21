// DAO: orders/list — GET /api/orders

export const ORDERS_ENDPOINT = "/api/orders" as const;
export const ORDERS_METHOD = "GET" as const;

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
export const STATUS_UNAUTHORIZED = 401 as const;
