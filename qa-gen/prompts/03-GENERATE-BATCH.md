# Phase 2B — Generate Multiple Slices (Batch)

Input that follows includes:

- SliceSpec JSON (between `--- SLICESPEC ---` markers)
- API Documentation / OpenAPI spec (between `--- API DOCUMENTATION ---` markers, if available)
- TARGET_SLICE_IDS: ["slice-a","slice-b",...]

## Directory structure

Files are organized by **domain** (the `slice` field in the spec), NOT by slice id.
Multiple slice ids that share the same `slice` value go into the same domain folder.
Strip the domain prefix from the feature filename (e.g., slice id `auth-login-success` with `slice: "auth"` → filename `login-success`).

For each target slice id, generate the 6 required files into `src/features/{domain}/`:

1. src/features/{domain}/{feature_name}.feature
2. src/features/{domain}/locators/{feature_name}.locators.json
3. src/features/{domain}/steps/{feature_name}.steps.ts
4. src/features/{domain}/actions/{feature_name}.actions.ts
5. src/features/{domain}/usecases/{feature_name}.usecases.ts
6. src/features/{domain}/dao/{feature_name}.dao.ts

Where:
- `{domain}` = the `slice` field from the spec (e.g., `auth`, `catalog`, `cart`, `checkout`)
- `{feature_name}` = the slice id with the domain prefix removed (e.g., `login-success`, `market-pricing`)
- If the slice id equals the domain (single-feature domain), keep the full id as filename

Example for slice id `auth-login-success` (slice: `auth`):
- src/features/auth/login-success.feature
- src/features/auth/locators/login-success.locators.json
- src/features/auth/steps/login-success.steps.ts
- src/features/auth/actions/login-success.actions.ts
- src/features/auth/usecases/login-success.usecases.ts
- src/features/auth/dao/login-success.dao.ts

## dao/ files

The `dao/` (Data Access Object) file contains typed interfaces and request/response shapes derived from the **OpenAPI documentation** provided in the input. It should export:
- Request/response TypeScript interfaces matching the OpenAPI schemas (e.g., `LoginRequest`, `LoginResponse`, `PizzaResponse`)
- Endpoint path constants (e.g., `export const LOGIN_ENDPOINT = "/api/auth/login"`)
- HTTP method constants (e.g., `export const LOGIN_METHOD = "POST"`)
- Header constants when relevant (e.g., `X-Country-Code`, `X-Language`)
- No implementation — just types and constants for use by actions and usecases

If OpenAPI documentation is available in the input, derive the interfaces from the actual schemas (field names, types, enums, constraints). If not available, use the `api.contracts` field from the slicespec and mark uncertain fields with `TODO_API_DOCS`.

Hard rules:

- Output ONLY file blocks.
- Do NOT add summaries.
- Keep each slice to 1–2 scenarios to avoid truncation.

Same rules as Phase 2:

- testing-agnostic, BRIEF, no "I", actor_label then "they"
- Every slice is UI-first (web/mobile). Do NOT generate API-only test features.
- Feature files test UI behavior. The API layer is captured in dao.ts for the actions to use.
- steps.ts calls usecases only
- usecases call actions only
- actions are tool-agnostic with TODO adapters; they may import types from dao.ts
- dao.ts exports typed interfaces and endpoint constants derived from the OpenAPI spec
- locators:
  - Every slice must have at least one UI locator
  - unknown locators -> TODO\_<NAME>
  - include "**visual**" ONLY if that slice has visual.required=true

Now wait for the input payload after this prompt.
