// DAO: orders/access-control — GET /api/orders/{order_id}

export const ORDER_DETAIL_ENDPOINT = "/api/orders/:order_id" as const;
export const ORDER_DETAIL_METHOD = "GET" as const;

/** Build the actual endpoint path */
export function orderDetailPath(orderId: string): string {
  return `/api/orders/${orderId}`;
}

export const STATUS_OK = 200 as const;
export const STATUS_FORBIDDEN = 403 as const;
export const STATUS_NOT_FOUND = 404 as const;
