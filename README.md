# OmniPizza Test Automation Framework

This is a **Multi-platform BDD test automation framework** using **Cucumber Gherkin + TypeScript**. It implements an advanced proxy/adapter pattern designed for scalable, multi-market, cross-platform execution (Web, Mobile, and API).

The framework acts as an automation testing ground specifically tailored for **OmniPizza** — a QA sandbox pizza ordering system with deterministic test users, multi-market behavior (MX, US, CH, JP), and controlled failure modes.

## ✨ Key Features

- **Multi-Platform Execution**: Test locally across Desktop Web, Responsive Web, iOS, and Android seamlessly.
- **Proxy Locator Pattern**: Run single generalized Gherkin steps mapped transparently to driver-specific locators at runtime via `locators.json`.
- **Decoupled Architecture**: Strict isolation between intent (BDD Scenarios) and implementation (Driver interactions, API requests).
- **Integrated QA-Gen Pipeline**: LLM-driven generation pipeline that ingests Product Requirement Documents (PRDs) and outputs completely scaffolded test domain structures.
- **Rich Telemetry & Metrics**: Comprehensive tracking of test flakiness, execution performance, and failure distributions.

## 🛠️ Technology Stack

- **Runtime:** Node.js (ESM), TypeScript (ES2022)
- **Package Manager:** pnpm
- **BDD Framework:** `@cucumber/cucumber` (12.x)
- **Web Drivers:** Playwright
- **Mobile Drivers:** WebDriverIO / Appium
- **AI Integration:** Anthropic, OpenAI, and Google Generative AI SDKs
- **Logging:** Pino & Pino Pretty

## 🚀 Getting Started

### Installation

Ensure you have `Node.js` and `pnpm` installed.

```bash
# Install dependencies
pnpm install
```

### Environment Configuration

Copy `.env.example` to `.env` and fill in your desired environment variables.
Key variables include:

- `PLATFORM`: `web`, `android`, `ios`, `api`
- `VIEWPORT`: `desktop`, `responsive`
- `DRIVER`: `playwright`, `appium`, `api`
- `COUNTRY_CODE`: `US`, `MX`, `CH`, `JP`

## 💻 Commands and Usage

Execute tests locally using a variety of predefined NPM scripts:

```bash
# Run all tests (resolves driver and platform from .env)
pnpm test

# Target specific Web Viewports
pnpm test:web:desktop
pnpm test:web:responsive

# Target Mobile Platforms
pnpm test:android
pnpm test:ios

# Run everything concurrently
pnpm test:parallel
```

### Running Specific Feature Sets

You can supply a direct path to a `.feature` file alongside the scripts:

```bash
PLATFORM=web VIEWPORT=desktop DRIVER=playwright pnpm test -- src/features/inventory/inventory.feature
```

### Telemetry & Metrics

Metrics scripts generate aggregated insights into the automation execution behaviors:

```bash
# Export execution results to CSV
pnpm metrics:csv

# Collect framework execution telemetry metrics
pnpm metrics:collect

# Gain insight into flaky tests
pnpm metrics:flaky
```

## 🏗️ Architecture & Directory Structure

The architecture strongly forces the separation of intent from implementation semantics.

```text
src/
├── core/             # Framework Core (Drivers, Actions, Proxy Resolvers, Config, Telemetry)
├── features/         # Vertical Test Slices (Domain domains: auth, catalog, checkout, etc.)
│   └── {domain}/     # Single vertical testing slice
│       ├── {feature}.feature       # Gherkin definitions
│       ├── dao/                    # API typed interfaces
│       ├── locators/               # Platform-agnostic JSON element locators
│       ├── steps/                  # Cucumber step definitions bindings
│       ├── actions/                # Tool-agnostic interaction interfaces
│       └── usecases/               # Feature orchestration and test assertions
├── support/          # Cucumber setup, hooks, and world contexts
└── testdata/         # Static JSON payloads and fixtures
qa-gen/               # Automation Pipeline definitions for LLM generation
```

## 🧠 Framework Design Patterns

1.  **Atomic Testing Approach:** Scenarios describe purely _what_ the actor is doing without relying on implementation details (e.g., avoiding terms like "clicks", "selectors" or "REST requests" inside Step Definitions).
2.  **Proxy Element Resolver:** Decouples specific locators from test logic. Each slice provides a `locators.json` dictionary. The Proxy resolves the `PLATFORM` (iOS vs. Web) context in real-time, retrieving the appropriate selector.
3.  **Strict Layering:** Steps ONLY talk to Use Cases. Use Cases orchestrate tool-agnostic Actions. Actions invoke the Proxy/Driver implementations.

## 🤖 QA-Gen LLM Pipeline

The framework features an integrated pipeline to scaffold code directly from PRD specifications. The scripts prompt Large Language Models in bounded batch slices.

The pipeline natively supports Anthropic Claude, Google Gemini, and OpenAI through an included Node.js runner script (`qa-gen/scripts/llm-runner.js`).

### 1. Provider Configuration

To select an LLM provider, configure your `.env` file. You must set **exactly one** `LLM_USE_<PROVIDER>` to `true`, along with the respective API key.

```env
# Example for Anthropic Claude
LLM_USE_CLAUDE=true
ANTHROPIC_API_KEY=sk-ant-xxx
# Optional: CLAUDE_MODEL (default: claude-sonnet-4-5-20250929)

# Example for Google Gemini
# LLM_USE_GEMINI=true
# GEMINI_API_KEY=AIzaSy...
# Optional: GEMINI_MODEL (default: gemini-2.5-pro)

# Example for OpenAI
# LLM_USE_OPENAI=true
# OPENAI_API_KEY=sk-xxx
# Optional: OPENAI_MODEL (default: gpt-4o)
```

### 2. Running the Pipeline

Once your environment is configured, point `LLM_CMD` to the local Node runner and execute the pipeline:

```bash
# Point LLM_CMD to the unified runner
export LLM_CMD="node qa-gen/scripts/llm-runner.js"

# Run the full generation pipeline against a PRD source
bash qa-gen/scripts/run-all.sh qa-gen/inputs/prd.md
```

- **Phase 1 (Extract):** Reads the PRD, generating a `slicespec.json`.
- **Phase 2 (Generate):** Reads the minified `slicespec.min.json` to generate the exact `.feature`, `.ts`, and `locators.json` structure for a new domain slice.
