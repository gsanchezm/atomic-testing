import { Given, When, Then } from "@cucumber/cucumber";
import {
  givenAuthenticatedUser,
  givenUnauthenticatedUser,
  whenRequestOrderList,
  whenRequestOrderListUnauthenticated,
  thenResponseStatus,
  thenOrdersBelongToUser,
} from "../usecases/orders-list.usecases.js";

Given("an OmniPizza user is authenticated as {string}", async function (username: string) {
  await givenAuthenticatedUser(this, username);
});

Given("an OmniPizza user is not authenticated", async function () {
  await givenUnauthenticatedUser(this);
});

When("they request their order list", async function () {
  await whenRequestOrderList(this);
});

When("they request the order list without credentials", async function () {
  await whenRequestOrderListUnauthenticated(this);
});

Then("the system responds with status {int}", async function (status: number) {
  await thenResponseStatus(this, status);
});

Then("the system returns only orders belonging to the authenticated user", async function () {
  await thenOrdersBelongToUser(this);
});
