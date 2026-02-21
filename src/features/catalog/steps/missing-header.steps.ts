import { Given, When, Then } from "@cucumber/cucumber";
import {
  authenticateUser,
  requestCatalogWithoutCountry,
  requestCatalogWithInvalidCountry,
  assertRejectedWithStatus,
} from "../usecases/catalog-missing-header.usecases";

Given(
  "an OmniPizza user is authenticated as {string}",
  async function (username: string) {
    this.authContext = await authenticateUser(username);
  }
);

When(
  "OmniPizza user requests the pizza catalog without a country code header",
  async function () {
    this.catalogResponse = await requestCatalogWithoutCountry(this.authContext);
  }
);

When(
  "OmniPizza user requests the pizza catalog with country code {string}",
  async function (countryCode: string) {
    this.catalogResponse = await requestCatalogWithInvalidCountry(
      this.authContext,
      countryCode
    );
  }
);

Then(
  "the system rejects the request with status {int}",
  async function (expectedStatus: number) {
    assertRejectedWithStatus(this.catalogResponse, expectedStatus);
  }
);
