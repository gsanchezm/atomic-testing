// DAO: checkout/phone-validation — POST /api/checkout (phone length validation)

export const CHECKOUT_ENDPOINT = "/api/checkout" as const;
export const CHECKOUT_METHOD = "POST" as const;

/** Phone constraints from OpenAPI CheckoutRequest schema */
export const PHONE_MIN_LENGTH = 8 as const;
export const PHONE_MAX_LENGTH = 20 as const;

export interface ValidationError {
  loc: (string | number)[];
  msg: string;
  type: string;
}

export interface HTTPValidationError {
  detail: ValidationError[];
}

export const STATUS_VALIDATION_ERROR = 422 as const;
