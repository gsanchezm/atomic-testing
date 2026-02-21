import fs from "node:fs";
import path from "node:path";

function getArg(flag, fallback) {
  const i = process.argv.indexOf(flag);
  if (i !== -1 && process.argv[i + 1]) return process.argv[i + 1];
  return fallback;
}

const inPath = getArg("--in", "qa-gen/specs/slicespec.json");
const outPath = getArg("--out", "qa-gen/specs/slicespec.min.json");
const onlySliceId = getArg("--slice", null);

function isEmptyValue(v) {
  if (v === null || v === undefined) return true;
  if (typeof v === "string") return v.trim() === "";
  if (Array.isArray(v)) return v.length === 0;
  if (typeof v === "object") return Object.keys(v).length === 0;
  return false;
}

function prune(obj) {
  if (Array.isArray(obj)) {
    const arr = obj.map(prune).filter((x) => !isEmptyValue(x));
    return arr;
  }
  if (obj && typeof obj === "object") {
    const out = {};
    for (const [k, v] of Object.entries(obj)) {
      const pv = prune(v);
      if (!isEmptyValue(pv)) out[k] = pv;
    }
    return out;
  }
  return obj;
}

function minSlice(s, index) {
  const warnings = [];

  // Validate required fields
  if (!s.id) warnings.push(`slices[${index}]: missing 'id'`);
  if (!s.slice) warnings.push(`slices[${index}] (${s.id || "?"}): missing 'slice'`);
  if (!s.capability) warnings.push(`slices[${index}] (${s.id || "?"}): missing 'capability'`);

  // Warn on common LLM field name variations
  if (s.ui) {
    if (s.ui.pages && !s.ui.screens) warnings.push(`slices[${index}] (${s.id}): found 'ui.pages' instead of 'ui.screens'`);
    if (s.ui.selectors && !s.ui.locators_needed) warnings.push(`slices[${index}] (${s.id}): found 'ui.selectors' instead of 'ui.locators_needed'`);
  }
  if (s.api) {
    if (s.api.endpoints && !s.api.resources) warnings.push(`slices[${index}] (${s.id}): found 'api.endpoints' instead of 'api.resources'`);
  }

  if (warnings.length > 0) {
    for (const w of warnings) process.stderr.write(`WARN: ${w}\n`);
  }

  // Keep only the fields Phase 2 needs to generate artifacts
  // Also accept common LLM variations as fallback
  const out = {
    id: s.id,
    slice: s.slice,
    capability: s.capability,
    preconditions: s.preconditions,
    outcomes: s.outcomes,
    tags: s.tags,
    ui: s.ui && {
      screens: s.ui.screens || s.ui.pages,
      locators_needed: s.ui.locators_needed || s.ui.selectors
    },
    visual: s.visual && {
      required: s.visual.required,
      snapshots: s.visual.snapshots,
      baselineKeyPrefix: s.visual.baselineKeyPrefix
    },
    api: s.api && {
      resources: s.api.resources || s.api.endpoints,
      contracts: s.api.contracts
    }
  };

  return prune(out);
}

function minSpec(spec) {
  // Validate root fields
  if (!spec.product_name) process.stderr.write("WARN: missing root 'product_name'\n");
  if (!spec.actor_label) process.stderr.write("WARN: missing root 'actor_label'\n");
  if (!Array.isArray(spec.slices) || spec.slices.length === 0) {
    process.stderr.write("WARN: 'slices' array is empty or missing\n");
  }

  const out = {
    product_name: spec.product_name,
    actor_label: spec.actor_label,
    channels: spec.channels,
    environments: spec.environments,
    localization: spec.localization,
    constraints: spec.constraints,
    visual_testing: spec.visual_testing,
    slices: Array.isArray(spec.slices)
      ? spec.slices.map((s, i) => minSlice(s, i))
      : []
  };

  return prune(out);
}

try {
  const raw = fs.readFileSync(inPath, "utf8");
  const spec = JSON.parse(raw);

  let min = minSpec(spec);

  if (onlySliceId) {
    min.slices = (min.slices || []).filter((s) => s.id === onlySliceId);
    if (min.slices.length === 0) {
      process.stderr.write(`WARN: no slice found with id '${onlySliceId}'\n`);
    }
  }

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, JSON.stringify(min, null, 2) + "\n", "utf8");

  process.stdout.write(
    `OK: wrote ${outPath} (${min.slices.length} slices, ${JSON.stringify(min).length} chars)\n`
  );
} catch (e) {
  process.stderr.write(`ERROR: ${e?.message || e}\n`);
  process.exit(1);
}
