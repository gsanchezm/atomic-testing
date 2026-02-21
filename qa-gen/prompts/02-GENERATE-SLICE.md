# Phase 2 — Generate One Slice (Feature + Locators + TS)

Input that follows includes:

- SliceSpec (full JSON or minimized)
- TARGET_SLICE_ID: "<kebab-case>"

Generate artifacts for the corresponding vertical slice, where {functionality} == TARGET_SLICE_ID.

Output Requirements (generate ONLY these 5 files):

1. src/tests/{slice}/features/{functionality}.feature
2. src/tests/{slice}/locators/{functionality}.locators.json
3. src/tests/{slice}/steps/{functionality}.steps.ts
4. src/tests/{slice}/actions/{functionality}.actions.ts
5. src/tests/{slice}/usecases/{functionality}.usecases.ts

Rules (Gherkin):

- Testing-agnostic, BRIEF steps. No tool names. No click/tap. No HTTP verbs like GET/POST. No selectors.
- No "I". First actor step: "{actor_label} ...". Subsequent steps: "they ...".
- Prefer assertions as: "Then the system ..."
- Atomic: 1–2 scenarios max. Each scenario validates ONE capability/outcome.
- Vertical slicing: folder name uses SliceSpec.slices[i].slice.
- Use tags: @atomic, @slice:<slice>, @capability:<...>, optional @channel:web|mobile|api, optional market/lang if present.

Rules (TS layering):

- steps.ts: binds exact step text -> calls use case functions only
- usecases.ts: orchestrates via actions only; returns plain objects for assertions
- actions.ts: defines testing-agnostic interfaces + TODO adapter placeholders (web/mobile/api)
- No Playwright/Appium/axios in any TS output

Locators JSON rules:

- If slice is API-only: output {}
- Otherwise:
  - regular locator keys in camelCase
  - web: string OR { "desktop": "...", "responsive": "..." }
  - mobile: optional { "android": "...", "ios": "..." }
  - Unknown locators must be TODO\_<NAME> (e.g., "TODO_WEB_SELECTOR", "TODO_LOGIN_BUTTON")
- Visual:
  - Only include reserved "**visual**" when SliceSpec.slices[i].visual.required == true
  - "**visual**" must follow the locators.schema.md guidance (baselineKey, capture, settle, diff, mask, region)
  - If API-only: do not include "**visual**" (still {})

Output must follow the file block format from the contract. No extra text.

Now wait for the input payload after this prompt.
