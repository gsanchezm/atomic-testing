import { Given, When, Then } from "@cucumber/cucumber";
import {
  authenticateUser,
  requestCatalogWithLanguage,
  assertCatalogLanguage,
} from "../usecases/catalog-localization.usecases";

Given(
  "an OmniPizza user is authenticated as {string}",
  async function (username: string) {
    this.authContext = await authenticateUser(username);
  }
);

When(
  "OmniPizza user requests the pizza catalog for country {string} with language {string}",
  async function (countryCode: string, language: string) {
    this.catalogResponse = await requestCatalogWithLanguage(
      this.authContext,
      countryCode,
      language
    );
  }
);

Then(
  "the system returns pizza names and descriptions in {string}",
  async function (language: string) {
    assertCatalogLanguage(this.catalogResponse, language);
  }
);
