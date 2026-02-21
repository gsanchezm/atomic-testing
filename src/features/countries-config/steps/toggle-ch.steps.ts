import { Given, When, Then } from "@cucumber/cucumber";
import {
  openCatalogWithLanguage,
  selectFrenchLanguage,
  selectGermanLanguage,
  verifyCatalogContentLanguage,
  verifyActiveLanguageToggle,
} from "../usecases/lang-toggle-ch.usecases";

Given(
  "an OmniPizza user is viewing the catalog in market {string} with language {string}",
  async function (market: string, language: string) {
    this.context = await openCatalogWithLanguage(market, language);
  }
);

When("they select the French language option", async function () {
  this.result = await selectFrenchLanguage(this.context);
});

When("they select the German language option", async function () {
  this.result = await selectGermanLanguage(this.context);
});

Then(
  "the system updates the catalog content to French",
  async function () {
    verifyCatalogContentLanguage(this.result, "fr");
  }
);

Then(
  "the system updates the catalog content to German",
  async function () {
    verifyCatalogContentLanguage(this.result, "de");
  }
);

Then(
  "the system displays the French language toggle as active",
  async function () {
    verifyActiveLanguageToggle(this.result, "fr");
  }
);

Then(
  "the system displays the German language toggle as active",
  async function () {
    verifyActiveLanguageToggle(this.result, "de");
  }
);
