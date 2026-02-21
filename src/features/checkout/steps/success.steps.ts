import { Given, When, Then } from "@cucumber/cucumber";
import {
  givenAuthenticatedUserWithCartForMarket,
  whenUserFillsCheckoutFieldsForMarket,
  whenUserSubmitsOrder,
  thenOrderConfirmedWithSuccessSummary,
  thenOrderTotalDisplayedInCurrency,
} from "../usecases/checkout-success.usecases";

Given(
  "an OmniPizza user is authenticated and has items in the cart for market {string}",
  async function (market: string) {
    await givenAuthenticatedUserWithCartForMarket(this, market);
  }
);

When(
  "they fill in the required checkout fields for {string}",
  async function (market: string) {
    await whenUserFillsCheckoutFieldsForMarket(this, market);
  }
);

When("they submit the order", async function () {
  await whenUserSubmitsOrder(this);
});

Then(
  "the system confirms the order with a success summary",
  async function () {
    await thenOrderConfirmedWithSuccessSummary(this);
  }
);

Then(
  "the system displays the order total in {string}",
  async function (currency: string) {
    await thenOrderTotalDisplayedInCurrency(this, currency);
  }
);
