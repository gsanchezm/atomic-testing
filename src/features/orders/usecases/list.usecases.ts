import { createOrderListActions } from "../actions/orders-list.actions.js";
import assert from "node:assert/strict";

const actions = createOrderListActions();

export async function givenAuthenticatedUser(world: any, username: string) {
  const { token } = await actions.authenticateUser(username, "pizza123");
  world.token = token;
  world.username = username;
}

export async function givenUnauthenticatedUser(world: any) {
  world.token = undefined;
  world.username = undefined;
}

export async function whenRequestOrderList(world: any) {
  const result = await actions.getOrders(world.token);
  world.response = result;
}

export async function whenRequestOrderListUnauthenticated(world: any) {
  const result = await actions.getOrdersUnauthenticated();
  world.response = result;
}

export async function thenResponseStatus(world: any, expectedStatus: number) {
  assert.equal(world.response.status, expectedStatus);
}

export async function thenOrdersBelongToUser(world: any) {
  const orders = world.response.body.orders ?? world.response.body;
  assert.ok(Array.isArray(orders), "Expected orders to be an array");
  for (const order of orders) {
    assert.equal(order.username, world.username, `Order ${order.id} does not belong to ${world.username}`);
  }
}
