// DAO: cart/quantity-update — Cart item quantity constraints

export interface CartItem {
  pizza_id: string;
  quantity: number; // min: 1, max: 10
}

/** Cart quantity boundaries from OpenAPI CartItem schema */
export const QUANTITY_MIN = 1 as const;
export const QUANTITY_MAX = 10 as const;
