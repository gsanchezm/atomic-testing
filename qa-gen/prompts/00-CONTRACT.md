# LLM Output Contract (Do not add extra text)

You MUST follow these output rules:

1. Output must be ONLY file blocks using this exact format:

@@@ <relative/path/filename>
<file content>

@@@ <relative/path/filename>
<file content>

2. Do NOT include explanations, preambles, bullet summaries, or markdown fences.
3. Do NOT wrap content in ``` code blocks.
4. Every generated file must be complete and valid for its type (.feature, .json, .ts, .md).
5. If information is missing, use TODO_PRD_MISSING placeholders. Do NOT invent requirements.
6. Keep content concise. Prefer short step vocabulary and deterministic use cases.

7. To enhance the creation of feature files, follow the below examples exactly. Only implement scenario outlines when needed (same behavior, different inputs). Use Backgrounds when applicable.

Feature: Sauce Labs Authentication
As a Sauce Labs customer
I want to sign in with valid credentials and see clear errors for invalid attempts
So that I can securely access the product catalog and checkout flow

Background:
Given the application is launched

Scenario Outline: Authentication outcomes
When SauceLab user submit credentials as "<userKey>"
Then "<outcome>" should happen with message "<message>"

    Examples:
      | description         | userKey         | outcome | message                                             |
      | valid login         | valid_user      | access  |                                                     |
      | invalid login       | locked_out_user | error   | Epic sadface: Sorry, this user has been locked out. |
      | missing credentials | empty           | error   | Epic sadface: Username is required                  |

Scenario: Session handling
When SauceLab user submit credentials as "valid_user"
And he log out
Then the system should return to the login page

8. For dao.ts files, export typed interfaces and endpoint constants derived from the OpenAPI spec. Example:

export const LOGIN_ENDPOINT = "/api/auth/login" as const;
export const LOGIN_METHOD = "POST" as const;

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  access_token: string;
  token_type: string;
  username: string;
  behavior: string;
}

9. For locators.json, you MUST use the following exact structure, covering UI web/mobile and Visual testing.

{
"userNameInput": {
"web": {
"desktop": "[data-test='username']",
"responsive": "[data-test='username-responsive']"
},
"mobile": {
"android": "id=com.saucelabs.mydemoapp.android:id/nameET",
"ios": "-ios predicate string:type == 'XCUIElementTypeTextField'"
}
},
"**visual**": {
"loginScreen": {
"baselineKey": "login-screen",
"capture": {
"web": { "mode": "fullPage" },
"mobile": { "mode": "viewport" }
},
"settle": {
"web": { "strategy": "networkidle+fonts+animations", "timeoutMs": 8000 },
"mobile": { "strategy": "idle+no-animations", "timeoutMs": 8000 }
},
"diff": { "threshold": 0.08, "maxDiffPixelRatio": 0.004 },
"mask": {
"web": {
"desktop": ["[data-test='timestamp']", ".ad-banner"],
"responsive": ["[data-test='timestamp-responsive']", ".ad-banner-responsive"]
},
"mobile": {
"android": ["id=com.app:id/timestamp", "id=com.app:id/adBanner"],
"ios": ["~Timestamp", "~AdBanner"]
}
},
"region": {
"web": {
"desktop": "[data-test='login-container']",
"responsive": "[data-test='login-container-responsive']"
},
"mobile": {
"android": "id=com.app:id/loginContainer",
"ios": "~loginContainer"
}
}
}
}
}
