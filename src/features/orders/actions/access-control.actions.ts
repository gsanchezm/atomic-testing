export interface OrderAccessControlActions {
  authenticateUser(username: string, password: string): Promise<{ token: string }>;
  getOwnOrderId(token: string): Promise<string>;
  getOrderDetail(token: string, orderId: string): Promise<{ status: number; body: any }>;
}

// TODO: Implement API adapter
export function createOrderAccessControlActions(): OrderAccessControlActions {
  return {
    async authenticateUser(_username, _password) {
      // TODO_API_ADAPTER: POST /api/auth/login { username, password } -> { token }
      throw new Error("Not implemented: authenticateUser");
    },
    async getOwnOrderId(_token) {
      // TODO_API_ADAPTER: GET /api/orders -> pick first order id belonging to user
      throw new Error("Not implemented: getOwnOrderId");
    },
    async getOrderDetail(_token, _orderId) {
      // TODO_API_ADAPTER: GET /api/orders/{orderId} with Authorization: Bearer <token> -> { status, body }
      throw new Error("Not implemented: getOrderDetail");
    },
  };
}
