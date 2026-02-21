import { Given, When, Then } from "@cucumber/cucumber";
import {
  givenAuthenticatedUser,
  whenRequestOrderDetail,
  thenResponseStatus,
} from "../usecases/orders-access-control.usecases.js";

Given("an OmniPizza user is authenticated as {string}", async function (username: string) {
  await givenAuthenticatedUser(this, username);
});

When("they request order detail for {string} order", async function (orderType: string) {
  await whenRequestOrderDetail(this, orderType);
});

Then("the system responds with status {int}", async function (status: number) {
  await thenResponseStatus(this, status);
});
