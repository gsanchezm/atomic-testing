export interface OrderListActions {
  authenticateUser(username: string, password: string): Promise<{ token: string }>;
  getOrders(token: string): Promise<{ status: number; body: any }>;
  getOrdersUnauthenticated(): Promise<{ status: number; body: any }>;
}

// TODO: Implement API adapter
export function createOrderListActions(): OrderListActions {
  return {
    async authenticateUser(_username, _password) {
      // TODO_API_ADAPTER: POST /api/auth/login { username, password } -> { token }
      throw new Error("Not implemented: authenticateUser");
    },
    async getOrders(_token) {
      // TODO_API_ADAPTER: GET /api/orders with Authorization: Bearer <token> -> { status, body }
      throw new Error("Not implemented: getOrders");
    },
    async getOrdersUnauthenticated() {
      // TODO_API_ADAPTER: GET /api/orders without Authorization header -> { status, body }
      throw new Error("Not implemented: getOrdersUnauthenticated");
    },
  };
}
