# Output Format (file blocks only)

The assistant MUST output only file blocks using this exact format:

@@@ <relative/path/filename>
<raw file content>

@@@ <relative/path/filename>
<raw file content>

Rules:
- Do NOT output explanations, summaries, headings, or extra text outside file blocks.
- Do NOT wrap content in markdown code fences (no ```).
- Each file block MUST start with a single line: @@@ <path>
- <path> MUST be relative to repository root (use forward slashes).
- Keep original file content raw (no escaping, no quoting).
- JSON must be valid JSON (double quotes, no trailing commas).
- TypeScript must be valid TS (ESM ok).
- If something is missing from the PRD, use TODO_PRD_MISSING (or TODO_<NAME> for locators).
- For API-only slices with no UI, the locators file MUST be: {}

Example (domain=auth, feature_name=sign-in):

@@@ src/features/auth/sign-in.feature
Feature: Authentication - Sign in
  ...

@@@ src/features/auth/locators/sign-in.locators.json
{
  "userNameInput": { "web": "TODO_WEB_SELECTOR" }
}

@@@ src/features/auth/steps/sign-in.steps.ts
import { Given, When, Then } from "@cucumber/cucumber";
...

@@@ src/features/auth/actions/sign-in.actions.ts
...

@@@ src/features/auth/usecases/sign-in.usecases.ts
...

@@@ src/features/auth/dao/sign-in.dao.ts
...
