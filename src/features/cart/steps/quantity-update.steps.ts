import { Given, When, Then } from "@cucumber/cucumber";
import {
  givenUserHasCartItemWithQuantity,
  whenUserIncreasesQuantityTo,
  whenUserDecreasesQuantityTo,
  whenUserAttemptsToExceedMaxQuantity,
  thenQuantityDisplayedAs,
  thenItemPriceRecalculated,
  thenQuantityRemainsAt,
} from "../usecases/cart-quantity-update.usecases";

Given(
  "an OmniPizza user has a pizza in the cart with quantity {int}",
  async function (quantity: number) {
    await givenUserHasCartItemWithQuantity(this, quantity);
  }
);

When(
  "they increase the item quantity to {int}",
  async function (quantity: number) {
    await whenUserIncreasesQuantityTo(this, quantity);
  }
);

When(
  "they decrease the item quantity to {int}",
  async function (quantity: number) {
    await whenUserDecreasesQuantityTo(this, quantity);
  }
);

When(
  "they attempt to increase the item quantity beyond {int}",
  async function (max: number) {
    await whenUserAttemptsToExceedMaxQuantity(this, max);
  }
);

Then(
  "the system displays the updated quantity as {int}",
  async function (expected: number) {
    await thenQuantityDisplayedAs(this, expected);
  }
);

Then(
  "the system recalculates the item price accordingly",
  async function () {
    await thenItemPriceRecalculated(this);
  }
);

Then(
  "the system keeps the quantity at {int}",
  async function (expected: number) {
    await thenQuantityRemainsAt(this, expected);
  }
);
