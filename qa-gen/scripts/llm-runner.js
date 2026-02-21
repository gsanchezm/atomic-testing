import { GoogleGenerativeAI } from "@google/generative-ai";
import Anthropic from "@anthropic-ai/sdk";
import OpenAI from "openai";
import fs from "node:fs";

// usage: node qa-gen/scripts/llm-runner.js
// Provider is resolved from LLM_USE_<PROVIDER>=true in env (exactly one must be true).

const PROVIDER_KEYS = ["claude", "gemini", "openai", "ollama"];

function resolveProvider() {
  const active = PROVIDER_KEYS.filter(
    (k) => process.env[`LLM_USE_${k.toUpperCase()}`] === "true"
  );

  if (active.length === 0) {
    throw new Error(
      "No LLM provider enabled. Set exactly one LLM_USE_<PROVIDER>=true in .env\n" +
      "  Available: " + PROVIDER_KEYS.map((k) => `LLM_USE_${k.toUpperCase()}`).join(", ")
    );
  }

  if (active.length > 1) {
    throw new Error(
      `Multiple LLM providers enabled: ${active.join(", ")}.\n` +
      "  Set exactly ONE LLM_USE_<PROVIDER>=true for feature generation."
    );
  }

  return active[0];
}

const provider = resolveProvider();
const input = fs.readFileSync(0, "utf8");

const providers = {
  claude: async () => {
    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) throw new Error("ANTHROPIC_API_KEY is missing.");

    const model = process.env.CLAUDE_MODEL || "claude-sonnet-4-5-20250929";
    const maxTokens = parseInt(process.env.CLAUDE_MAX_TOKENS || "16000", 10);

    const anthropic = new Anthropic({ apiKey });
    const msg = await anthropic.messages.create({
      model,
      max_tokens: maxTokens,
      messages: [{ role: "user", content: input }],
    });

    return msg.content[0].text;
  },

  gemini: async () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) throw new Error("GEMINI_API_KEY is missing.");

    const model = process.env.GEMINI_MODEL || "gemini-2.5-pro";

    const genAI = new GoogleGenerativeAI(apiKey);
    const genModel = genAI.getGenerativeModel({ model });

    const result = await genModel.generateContent(input);
    return result.response.text();
  },

  openai: async () => {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) throw new Error("OPENAI_API_KEY is missing.");

    const model = process.env.OPENAI_MODEL || "gpt-4o";
    const maxTokens = parseInt(process.env.OPENAI_MAX_TOKENS || "16000", 10);

    const openai = new OpenAI({ apiKey });
    const response = await openai.chat.completions.create({
      model,
      max_tokens: maxTokens,
      messages: [{ role: "user", content: input }],
    });

    return response.choices[0].message.content;
  },

  ollama: async () => {
    const model = process.env.OLLAMA_MODEL || "llama3.1";
    const host = process.env.OLLAMA_HOST || "http://127.0.0.1:11434";
    const numCtx = parseInt(process.env.OLLAMA_NUM_CTX || "8192", 10);

    const response = await fetch(`${host}/api/generate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model,
        prompt: input,
        stream: false,
        options: { num_ctx: numCtx },
      }),
    });

    if (!response.ok) {
      throw new Error(
        `Ollama Error: ${response.status} ${response.statusText}`,
      );
    }

    const data = await response.json();
    return data.response;
  },
};

async function run() {
  try {
    process.stderr.write(`LLM provider: ${provider}\n`);
    const runner = providers[provider];
    const output = await runner();
    process.stdout.write(output);
  } catch (error) {
    console.error("API Runner Error:", error);
    process.exit(1);
  }
}

run();
