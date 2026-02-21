export interface LangContext {
  market: string;
  currentLanguage: string;
  authenticated: boolean;
}

export interface LangToggleResult {
  activeLanguage: string;
  catalogLanguage: string;
  catalogItems: Array<{ name: string; description: string }>;
}

export async function navigateToCatalog(
  market: string,
  language: string
): Promise<LangContext> {
  // TODO: Adapter — navigate to catalog page with market=CH and language param
  // Web: open BASE_URL/catalog?country=CH&lang=<language>
  // Mobile: navigate to catalog screen with market and language set
  throw new Error("Not implemented: navigateToCatalog adapter");
}

export async function activateLanguageToggle(
  context: LangContext,
  targetLanguage: string
): Promise<LangToggleResult> {
  // TODO: Adapter — activate the language toggle element
  // If targetLanguage is "fr", use locator langToggleFR
  // If targetLanguage is "de", use locator langToggleDE
  // Wait for catalog content to refresh after toggle
  // Returns updated catalog state with active language and items
  throw new Error("Not implemented: activateLanguageToggle adapter");
}

export async function readActiveToggleState(
  context: LangContext
): Promise<{ activeLanguage: string }> {
  // TODO: Adapter — read which language toggle is currently in active state
  // Check aria-selected, active class, or equivalent indicator on langToggleDE / langToggleFR
  throw new Error("Not implemented: readActiveToggleState adapter");
}
