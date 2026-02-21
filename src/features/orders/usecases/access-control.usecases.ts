import { createOrderAccessControlActions } from "../actions/orders-access-control.actions.js";
import assert from "node:assert/strict";

const actions = createOrderAccessControlActions();

const FOREIGN_ORDER_ID = "order-foreign-00000000";
const UNKNOWN_ORDER_ID = "order-nonexistent-99999999";

export async function givenAuthenticatedUser(world: any, username: string) {
  const { token } = await actions.authenticateUser(username, "pizza123");
  world.token = token;
  world.username = username;
}

export async function whenRequestOrderDetail(world: any, orderType: string) {
  let orderId: string;

  switch (orderType) {
    case "own":
      orderId = await actions.getOwnOrderId(world.token);
      break;
    case "foreign":
      orderId = FOREIGN_ORDER_ID;
      break;
    case "unknown":
      orderId = UNKNOWN_ORDER_ID;
      break;
    default:
      throw new Error(`Unknown order type: ${orderType}`);
  }

  const result = await actions.getOrderDetail(world.token, orderId);
  world.response = result;
}

export async function thenResponseStatus(world: any, expectedStatus: number) {
  assert.equal(world.response.status, expectedStatus);
}
