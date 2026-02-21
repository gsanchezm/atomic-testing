# Locator JSON Schema (tool-agnostic + visual testing)

Purpose:
- Define the expected structure of `*.locators.json` files per vertical slice.
- Keep selectors as strings. Do not include tool code here.
- Allow partial platform coverage (web-only, mobile-only, etc).
- Support visual baseline definitions through a reserved `__visual__` node.
- If unknown, use TODO placeholders. Do not invent selectors.

## Root Structure
- A locator file is a JSON object.
- Regular locator keys are stable names in camelCase.
- The reserved key `__visual__` stores visual test definitions.

Example:
{
  "userNameInput": { ... },
  "loginButton": { ... },
  "__visual__": { ... }
}

## Supported Locator Nodes
Each regular locator entry MAY include `web`, `mobile`, or both.

Example:
{
  "userNameInput": {
    "web": {
      "desktop": "TODO_DESKTOP_SELECTOR",
      "responsive": "TODO_RESPONSIVE_SELECTOR"
    },
    "mobile": {
      "android": "TODO_ANDROID_SELECTOR",
      "ios": "TODO_IOS_SELECTOR"
    }
  }
}

## Visual Testing Node
`__visual__` is a map of snapshot names.

Each snapshot object MAY include:
- `baselineKey` (string): stable identifier for baseline image grouping.
- `capture` (object): per-platform capture mode.
- `settle` (object): per-platform readiness strategy + timeout.
- `diff` (object): visual comparison thresholds.
- `mask` (object): selectors to ignore dynamic areas.
- `region` (object): selector of region to capture/compare.

Expected shape:
{
  "__visual__": {
    "snapshotName": {
      "baselineKey": "string",
      "capture": {
        "web": { "mode": "fullPage|viewport|element" },
        "mobile": { "mode": "viewport|element" }
      },
      "settle": {
        "web": { "strategy": "string", "timeoutMs": 8000 },
        "mobile": { "strategy": "string", "timeoutMs": 8000 }
      },
      "diff": {
        "threshold": 0.08,
        "maxDiffPixelRatio": 0.004
      },
      "mask": {
        "web": {
          "desktop": ["selector1", "selector2"],
          "responsive": ["selector1", "selector2"]
        },
        "mobile": {
          "android": ["selector1", "selector2"],
          "ios": ["selector1", "selector2"]
        }
      },
      "region": {
        "web": {
          "desktop": "selector",
          "responsive": "selector"
        },
        "mobile": {
          "android": "selector",
          "ios": "selector"
        }
      }
    }
  }
}

## Combined Example (valid JSON)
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
  "loginButton": {
    "web": {
      "desktop": "[data-test='login-button']",
      "responsive": "[data-test='login-button-responsive']"
    },
    "mobile": {
      "android": "~Tap to login with given credentials",
      "ios": "~Login"
    }
  },
  "__visual__": {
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
      "diff": {
        "threshold": 0.08,
        "maxDiffPixelRatio": 0.004
      },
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

## Selector String Guidance (keep it generic)
- Web selectors: CSS or XPath strings are allowed (prefer stable attributes if known).
  - Examples: "[data-test='login']", "#submit", "xpath=//button[.='Sign in']"
- Mobile selectors: keep as a single string (strategy + value if you have it).
  - Examples: "id=com.app:id/login", "~Login", "-ios predicate string:label == 'Login'"
- Visual `mask` entries are arrays of selector strings.
- Visual `region` entries are single selector strings.

## TODO Placeholders (mandatory if unknown)
Use clear TODO markers:
- "TODO_WEB_SELECTOR"
- "TODO_DESKTOP_SELECTOR"
- "TODO_RESPONSIVE_SELECTOR"
- "TODO_ANDROID_SELECTOR"
- "TODO_IOS_SELECTOR"
- "TODO_BASELINE_KEY"
- "TODO_VISUAL_REGION_SELECTOR"
- Or a specific name: "TODO_CART_EDIT_BUTTON"

## Non-Goals
- Do NOT add tool-specific code or locator builders.
- Do NOT embed environment variables.
- Do NOT add comments inside JSON (JSON does not allow comments).
