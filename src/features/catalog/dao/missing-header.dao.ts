// DAO: catalog/missing-header — GET /api/pizzas (400 when X-Country-Code missing/invalid)

export const PIZZAS_ENDPOINT = "/api/pizzas" as const;
export const PIZZAS_METHOD = "GET" as const;

export const HEADER_COUNTRY_CODE = "X-Country-Code" as const;

export interface ValidationError {
  loc: (string | number)[];
  msg: string;
  type: string;
}

export interface HTTPValidationError {
  detail: ValidationError[];
}

export const STATUS_BAD_REQUEST = 400 as const;
