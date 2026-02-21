import { Given, When, Then } from "@cucumber/cucumber";
import {
  authenticateUser,
  navigateToCatalog,
  assertAllPricesZero,
  assertAllImagesBroken,
} from "../usecases/catalog-problem-user.usecases";

Given(
  "an OmniPizza user is authenticated as {string}",
  async function (username: string) {
    this.authContext = await authenticateUser(username);
  }
);

When(
  "they navigate to the catalog screen for country {string}",
  async function (countryCode: string) {
    this.catalogResult = await navigateToCatalog(this.authContext, countryCode);
  }
);

Then(
  "the system displays all pizza prices as {float}",
  async function (expectedPrice: number) {
    assertAllPricesZero(this.catalogResult, expectedPrice);
  }
);

Then(
  "the system displays broken image sources for all pizzas",
  async function () {
    assertAllImagesBroken(this.catalogResult);
  }
);
