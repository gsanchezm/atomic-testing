import { Given, When, Then } from "@cucumber/cucumber";
import {
  givenUserHasItemsInCartUnderMarket,
  givenUserPreviouslyChangedMarket,
  whenUserChangesMarketTo,
  thenCartIsEmpty,
  thenCartCountIs,
} from "../usecases/cart-market-change-clear.usecases";

Given(
  "an OmniPizza user has items in the cart under market {string}",
  async function (market: string) {
    await givenUserHasItemsInCartUnderMarket(this, market);
  }
);

Given(
  "an OmniPizza user had items in the cart under market {string}",
  async function (market: string) {
    await givenUserHasItemsInCartUnderMarket(this, market);
  }
);

Given(
  "they previously changed the market to {string}",
  async function (market: string) {
    await givenUserPreviouslyChangedMarket(this, market);
  }
);

When(
  "they change the market to {string}",
  async function (market: string) {
    await whenUserChangesMarketTo(this, market);
  }
);

When(
  "they change the market back to {string}",
  async function (market: string) {
    await whenUserChangesMarketTo(this, market);
  }
);

Then("the system empties the cart", async function () {
  await thenCartIsEmpty(this);
});

Then(
  "the system displays a cart count of {int}",
  async function (count: number) {
    await thenCartCountIs(this, count);
  }
);
