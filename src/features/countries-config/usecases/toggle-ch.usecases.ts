import { strict as assert } from "node:assert";
import {
  type LangContext,
  type LangToggleResult,
  activateLanguageToggle,
  navigateToCatalog,
} from "../actions/lang-toggle-ch.actions";

export async function openCatalogWithLanguage(
  market: string,
  language: string
): Promise<LangContext> {
  return navigateToCatalog(market, language);
}

export async function selectFrenchLanguage(
  context: LangContext
): Promise<LangToggleResult> {
  return activateLanguageToggle(context, "fr");
}

export async function selectGermanLanguage(
  context: LangContext
): Promise<LangToggleResult> {
  return activateLanguageToggle(context, "de");
}

export function verifyCatalogContentLanguage(
  result: LangToggleResult,
  expectedLanguage: string
): void {
  assert.equal(
    result.catalogLanguage,
    expectedLanguage,
    `Expected catalog language "${expectedLanguage}" but got "${result.catalogLanguage}"`
  );
  assert.ok(
    result.catalogItems.length > 0,
    "Catalog should contain at least one item after language switch"
  );
}

export function verifyActiveLanguageToggle(
  result: LangToggleResult,
  expectedLanguage: string
): void {
  assert.equal(
    result.activeLanguage,
    expectedLanguage,
    `Expected active toggle "${expectedLanguage}" but got "${result.activeLanguage}"`
  );
}
