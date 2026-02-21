# Phase 1 — PRD + API Docs -> Extract + SliceSpec

Read the PRD and (optionally) the OpenAPI documentation from the input that follows this prompt.

Input may include:
- PRD: a URL line, pasted text, or converted text from PDF/DOCX/MD
- API Docs: OpenAPI/Swagger JSON spec (used to enrich `api.resources` and `api.contracts`)

Rules:
- Do NOT invent requirements.
- If missing, write TODO_PRD_MISSING.
- Keep the extraction short and structured.
- **Every slice MUST have a UI component** (web and/or mobile). Do NOT create API-only slices.
- The `api` section in each slice captures which endpoints the UI interacts with — this is used to generate typed DAO files, NOT to create API test features.

Output ONLY these two files:

@@@ qa-gen/specs/prd.extract.md
- Product name: ...
- Actor label: "<ProductName> user" (or "Application user" if unknown)
- Roles: ...
- Channels: web | mobile | api | other
- Key entities: ...
- Auth/session: ...
- Localization/market rules: ...
- Constraints/limits: ...
- Visual testing: supported? what pages/screens need baselines? dynamic areas?
- Core journeys: ...
- Non-functional requirements affecting testing: ...
- Environments/URLs found in PRD: ...

@@@ qa-gen/specs/slicespec.json
{
  "product_name": "Application",
  "actor_label": "Application user",
  "channels": ["web","mobile","api"],
  "constraints": ["TODO_PRD_MISSING"],
  "localization": {
    "supported": false,
    "markets": [],
    "languages": [],
    "context_mechanism": "TODO_PRD_MISSING"
  },
  "environments": {
    "web_base_url": "TODO_PRD_MISSING",
    "api_base_url": "TODO_PRD_MISSING",
    "api_docs_url": "TODO_PRD_MISSING",
    "mobile": "TODO_PRD_MISSING"
  },
  "visual_testing": {
    "supported": false,
    "defaults": {
      "diff": { "threshold": 0.08, "maxDiffPixelRatio": 0.004 },
      "settle": { "timeoutMs": 8000 }
    }
  },
  "slices": [
    {
      "id": "kebab-case",
      "slice": "auth|catalog|checkout|orders|settings|other",
      "capability": "short capability name",
      "preconditions": ["."],
      "outcomes": ["primary observable outcome"],
      "tags": ["@atomic","@slice:<slice>","@capability:<capability>","@channel:web|mobile|api"],
      "ui": { "screens": ["."], "locators_needed": ["."] },
      "api": { "resources": ["."], "contracts": ["."] },
      "visual": {
        "required": false,
        "baselineKeyPrefix": "TODO_BASELINE_PREFIX_OR_EMPTY",
        "snapshots": [
          {
            "name": "kebab-case-snapshot",
            "baselineKey": "TODO_BASELINE_KEY",
            "regionHint": "TODO_VISUAL_REGION_SELECTOR_OR_EMPTY",
            "maskHints": ["TODO_MASK_SELECTOR_OR_EMPTY"]
          }
        ]
      }
    }
  ]
}

SliceSpec rules:
- Create at least 8 slices when the PRD supports it.
- Each slice should map to 1–2 atomic scenarios later.
- Use kebab-case for slice IDs.
- The `slice` field is the **domain grouper** — it determines the parent folder under `src/features/{slice}/`. Multiple slice IDs can share the same `slice` value (e.g., `auth-login-success` and `auth-login-failure` both have `slice: "auth"`).
- The slice `id` should be prefixed with the domain name (e.g., `auth-login-success`, `catalog-market-pricing`).
- Use only channels present in the PRD.
- **CRITICAL: Do NOT create API-only slices.** Every slice MUST have `ui.screens` with at least one screen and `ui.locators_needed` with at least one locator. The test framework is UI-first (web + mobile) with API knowledge used for DAO generation, NOT for standalone API testing.
- Tags must include `@channel:web` and/or `@channel:mobile`. Do NOT use `@channel:api` as the only channel.
- For each slice, the `api.resources` and `api.contracts` fields should capture the relevant API endpoints and request/response shapes from the OpenAPI spec — these will be used to generate `dao/` files with typed TypeScript interfaces (not test cases).
- If OpenAPI documentation is provided in the input, use it to populate accurate `api.resources` (method + path) and `api.contracts` (status codes, request/response schema names and fields).