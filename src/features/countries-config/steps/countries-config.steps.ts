import { Given, When, Then } from "@cucumber/cucumber";
import {
  authenticateForCountries,
  requestCountries,
  verifyCountryList,
  verifyExpectedMarkets,
} from "../usecases/countries-config.usecases";

Given(
  "an OmniPizza user is authenticated as {string}",
  async function (username: string) {
    this.context = await authenticateForCountries(username);
  }
);

When("they request the list of available countries", async function () {
  this.result = await requestCountries(this.context);
});

Then(
  "the system responds with a list of country configurations",
  async function () {
    verifyCountryList(this.result);
  }
);

Then(
  "the system includes entries for markets MX, US, CH, and JP",
  async function () {
    verifyExpectedMarkets(this.result, ["MX", "US", "CH", "JP"]);
  }
);
