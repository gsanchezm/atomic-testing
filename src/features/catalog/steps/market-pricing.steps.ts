import { Given, When, Then } from "@cucumber/cucumber";
import {
  authenticateForCatalog,
  setMarket,
  viewCatalog,
  requestCatalogWithoutCountry,
  verifyCurrencyPricing,
  verifyCatalogVisual,
  verifyMissingCountryCodeError,
} from "../usecases/catalog-market-pricing.usecases";

Given(
  "an OmniPizza user is authenticated as {string}",
  async function (username: string) {
    this.context = await authenticateForCatalog(username);
  }
);

Given("the selected market is {string}", async function (market: string) {
  this.context = setMarket(this.context, market);
});

When("they view the pizza catalog", async function () {
  this.result = await viewCatalog(this.context);
});

When(
  "they request the catalog without a country code",
  async function () {
    this.result = await requestCatalogWithoutCountry(this.context);
  }
);

Then(
  "the system displays pizza prices in {word} currency",
  async function (currency: string) {
    verifyCurrencyPricing(this.result, currency);
  }
);

Then(
  "the system renders the catalog pricing correctly",
  async function () {
    await verifyCatalogVisual(this.result);
  }
);

Then(
  "the system responds with a 400 missing country code error",
  async function () {
    verifyMissingCountryCodeError(this.result);
  }
);
