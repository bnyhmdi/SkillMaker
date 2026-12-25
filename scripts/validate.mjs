#!/usr/bin/env node
/**
 * SkillMaker Validator (Zero-Dependency, Node 18+)
 * - Default mode: validates the SkillMaker repository itself.
 * - Target mode:  `node scripts/validate.mjs --target <path-to-skill-dir>`
 *                 validates any user-generated skill folder created with SkillMaker.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");

const ALLOWED_KEYS = new Set([
  "name",
  "description",
  "license",
  "compatibility",
  "metadata",
  "allowed-tools",
]);

const MAX_SKILL_BYTES = 65536; // 64 KB ceiling for a single SKILL.md

const LEAK_PATTERNS = [
  { label: "Windows personal user path", regex: /C:\\Users\\[A-Za-z0-9._-]+/i },
  { label: "Unix personal home path", regex: /\/Users\/[A-Za-z0-9._-]+\// },
  { label: "OpenAI-style secret key", regex: /\bsk-[A-Za-z0-9]{20,}\b/ },
  { label: "GitHub PAT token", regex: /\bghp_[A-Za-z0-9]{20,}\b/ },
  { label: "Google API key", regex: /\bAIza[0-9A-Za-z_-]{20,}\b/ },
];

const DANGEROUS_SCRIPT_PATTERNS = [
  { label: "Pipe remote script to shell (curl|sh)", regex: /\bcurl\b[^|\n]*\|\s*(?:ba)?sh\b/i },
  { label: "Pipe remote script to shell (wget|sh)", regex: /\bwget\b[^|\n]*\|\s*(?:ba)?sh\b/i },
  { label: "Destructive root delete (rm -rf /)", regex: /\brm\s+-rf\s+\/(?:\s|$)/ },
  { label: "Dynamic eval/new Function", regex: /\b(?:eval\s*\(|new\s+Function\s*\()/ },
];

function stripMatchingQuotes(value, filePath, lineNo, fail) {
  const trimmed = value.trim();
  if (!trimmed) return "";
  const first = trimmed[0];
  if (first === '"' || first === "'") {
    if (trimmed.length < 2 || trimmed[trimmed.length - 1] !== first) {
      fail(`${filePath}:${lineNo}: unclosed quote in YAML value`);
      return trimmed;
    }
    return trimmed.slice(1, -1);
  }
  return trimmed;
}

export function parseFrontmatter(content, filePath, fail) {
  const normalized = content.replace(/\r\n/g, "\n");
  if (!normalized.startsWith("---\n")) {
    fail(`${filePath}: missing opening YAML frontmatter (---)`);
    return null;
  }
  const endIdx = normalized.indexOf("\n---\n", 4);
  if (endIdx === -1) {
    fail(`${filePath}: missing closing YAML frontmatter (---)`);
    return null;
  }
  const yamlBlock = normalized.slice(4, endIdx);
  const body = normalized.slice(endIdx + 5);
  const lines = yamlBlock.split("\n");
  const fields = {};
  let currentKey = null;
  let blockMode = null;

  lines.forEach((rawLine, idx) => {
    const lineNo = idx + 2;
    if (!rawLine.trim() || rawLine.trim().startsWith("#")) return;
    if (rawLine.includes("\t")) {
      fail(`${filePath}:${lineNo}: tab character forbidden in YAML indentation`);
      return;
    }
    const indent = rawLine.length - rawLine.trimStart().length;
    if (indent === 0) {
      const m = rawLine.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
      if (!m) {
        fail(`${filePath}:${lineNo}: malformed frontmatter line "${rawLine}"`);
        return;
      }
      const [, key, rest] = m;
      if (!ALLOWED_KEYS.has(key)) {
        fail(`${filePath}:${lineNo}: disallowed frontmatter key "${key}"`);
      }
      if (Object.prototype.hasOwnProperty.call(fields, key)) {
        fail(`${filePath}:${lineNo}: duplicate frontmatter key "${key}"`);
      }
      currentKey = key;
      const trimmedRest = rest.trim();
      if (trimmedRest === ">-" || trimmedRest === "|" || trimmedRest === ">" || trimmedRest === "|-") {
        blockMode = "scalar";
        fields[key] = "";
      } else if (trimmedRest === "") {
        blockMode = "map";
        fields[key] = {};
      } else {
        blockMode = null;
        fields[key] = stripMatchingQuotes(trimmedRest, filePath, lineNo, fail);
      }
    } else if (currentKey && blockMode === "scalar") {
      fields[currentKey] = fields[currentKey]
        ? `${fields[currentKey]} ${rawLine.trim()}`
        : rawLine.trim();
    } else if (currentKey && blockMode === "map") {
      const trimmed = rawLine.trim();
      if (trimmed.startsWith("- ")) {
        if (!Array.isArray(fields[currentKey])) fields[currentKey] = [];
        fields[currentKey].push(stripMatchingQuotes(trimmed.slice(2), filePath, lineNo, fail));
      } else {
        const nm = trimmed.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
        if (!nm) {
          fail(`${filePath}:${lineNo}: malformed nested YAML line "${trimmed}"`);
          return;
        }
        fields[currentKey][nm[1]] = stripMatchingQuotes(nm[2], filePath, lineNo, fail);
      }
    } else {
      fail(`${filePath}:${lineNo}: unexpected indentation without parent block`);
    }
  });

  return { fields, body };
}

function scanLeaks(filePath, content, fail) {
  for (const { label, regex } of LEAK_PATTERNS) {
    if (regex.test(content)) {
      fail(`${filePath}: potential sensitive leak detected (${label})`);
    }
  }
}

function scanScriptSafety(filePath, content, fail) {
  for (const { label, regex } of DANGEROUS_SCRIPT_PATTERNS) {
    if (regex.test(content)) {
      fail(`${filePath}: dangerous script pattern detected (${label})`);
    }
  }
}

export function validateJsonSpec(filePath, relLabel, fail) {
  const raw = fs.readFileSync(filePath, "utf8");
  scanLeaks(relLabel, raw, fail);
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      fail(`${relLabel}: JSON spec root must be an object`);
      return null;
    }
    return { keys: Object.keys(parsed).length, bytes: Buffer.byteLength(raw, "utf8") };
  } catch (err) {
    fail(`${relLabel}: invalid JSON (${err.message})`);
    return null;
  }
}

export function validateSkillDir(skillDir, relLabel, fail) {
  const skillMdPath = path.join(skillDir, "SKILL.md");
  if (!fs.existsSync(skillMdPath)) {
    fail(`${relLabel}: missing SKILL.md`);
    return null;
  }
  const stat = fs.statSync(skillMdPath);
  if (stat.size > MAX_SKILL_BYTES) {
    fail(`${relLabel}/SKILL.md: exceeds ${MAX_SKILL_BYTES} bytes (${stat.size} bytes)`);
  }
  const content = fs.readFileSync(skillMdPath, "utf8");
  scanLeaks(`${relLabel}/SKILL.md`, content, fail);
  const parsed = parseFrontmatter(content, `${relLabel}/SKILL.md`, fail);
  if (!parsed) return null;

  const { fields, body } = parsed;
  const folderName = path.basename(skillDir);
  if (!fields.name || typeof fields.name !== "string") {
    fail(`${relLabel}/SKILL.md: missing required "name"`);
  } else {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(fields.name)) {
      fail(`${relLabel}/SKILL.md: "name" must be lowercase kebab-case (got "${fields.name}")`);
    }
    if (fields.name !== folderName) {
      fail(`${relLabel}/SKILL.md: "name" ("${fields.name}") must match folder ("${folderName}")`);
    }
  }
  if (!fields.description || typeof fields.description !== "string") {
    fail(`${relLabel}/SKILL.md: missing required "description"`);
  } else if (fields.description.length > 1024) {
    fail(`${relLabel}/SKILL.md: "description" exceeds 1024 chars (${fields.description.length})`);
  }

  // Validate references/*.md links & detect orphans
  const refsDir = path.join(skillDir, "references");
  const linkedRefs = new Set();
  const refLinkRegex = /\]\((references\/[^)\s]+)\)/g;
  let m;
  while ((m = refLinkRegex.exec(body)) !== null) {
    const refRel = m[1];
    if (refRel.includes("..")) {
      fail(`${relLabel}/SKILL.md: unsafe path traversal in link "${refRel}"`);
      continue;
    }
    linkedRefs.add(refRel);
    const fullRef = path.join(skillDir, refRel);
    if (!fs.existsSync(fullRef)) {
      fail(`${relLabel}/SKILL.md: broken reference link "${refRel}"`);
    }
  }

  // Validate any scripts/* links referenced inside SKILL.md
  const scriptLinkRegex = /\]\((scripts\/[^)\s]+)\)/g;
  while ((m = scriptLinkRegex.exec(body)) !== null) {
    const scrRel = m[1];
    if (scrRel.includes("..")) {
      fail(`${relLabel}/SKILL.md: unsafe path traversal in script link "${scrRel}"`);
      continue;
    }
    if (!fs.existsSync(path.join(skillDir, scrRel))) {
      fail(`${relLabel}/SKILL.md: broken script link "${scrRel}"`);
    }
  }

  let refCount = 0;
  if (fs.existsSync(refsDir) && fs.statSync(refsDir).isDirectory()) {
    const refFiles = fs
      .readdirSync(refsDir)
      .filter((f) => f.endsWith(".md"))
      .sort();
    refCount = refFiles.length;
    for (const f of refFiles) {
      const refRel = `references/${f}`;
      if (!linkedRefs.has(refRel)) {
        fail(`${relLabel}/${refRel}: orphan reference file (not linked from SKILL.md)`);
      }
      scanLeaks(`${relLabel}/${refRel}`, fs.readFileSync(path.join(refsDir, f), "utf8"), fail);
    }
  }

  // Scan optional skill-local scripts/ for safety & leaks
  const localScriptsDir = path.join(skillDir, "scripts");
  let scriptCount = 0;
  if (fs.existsSync(localScriptsDir) && fs.statSync(localScriptsDir).isDirectory()) {
    const scrFiles = fs.readdirSync(localScriptsDir).filter((f) => !f.startsWith("."));
    scriptCount = scrFiles.length;
    for (const f of scrFiles) {
      const full = path.join(localScriptsDir, f);
      if (fs.statSync(full).isFile()) {
        const src = fs.readFileSync(full, "utf8");
        scanLeaks(`${relLabel}/scripts/${f}`, src, fail);
        scanScriptSafety(`${relLabel}/scripts/${f}`, src, fail);
      }
    }
  }

  // Validate optional skill-local assets/*.json specs
  const localAssetsDir = path.join(skillDir, "assets");
  if (fs.existsSync(localAssetsDir) && fs.statSync(localAssetsDir).isDirectory()) {
    for (const f of fs.readdirSync(localAssetsDir).filter((x) => x.endsWith(".json"))) {
      validateJsonSpec(path.join(localAssetsDir, f), `${relLabel}/assets/${f}`, fail);
    }
  }

  const words = body.trim().split(/\s+/).filter(Boolean).length;
  return {
    name: typeof fields.name === "string" ? fields.name : folderName,
    descLen: typeof fields.description === "string" ? fields.description.length : 0,
    words,
    refCount,
    scriptCount,
  };
}

function main() {
  const errors = [];
  const fail = (msg) => errors.push(msg);
  const args = process.argv.slice(2);
  const targetIdx = args.indexOf("--target");

  if (targetIdx !== -1) {
    const targetArg = args[targetIdx + 1];
    if (!targetArg) {
      console.error("Usage: node scripts/validate.mjs --target <path-to-skill-dir-or-json>");
      process.exit(1);
    }
    const targetPath = path.resolve(process.cwd(), targetArg);
    if (!fs.existsSync(targetPath)) {
      console.error(`FAIL: target path not found: ${targetPath}`);
      process.exit(1);
    }
    if (fs.statSync(targetPath).isFile() && targetPath.endsWith(".json")) {
      const summary = validateJsonSpec(targetPath, path.basename(targetPath), fail);
      if (errors.length > 0) {
        console.error(`FAIL (${errors.length} error(s)):`);
        for (const e of errors) console.error(`  - ${e}`);
        process.exit(1);
      }
      console.log(
        `STRUCTURE VALID: JSON spec "${path.basename(targetPath)}" passed (keys=${summary.keys}, bytes=${summary.bytes}, 0 leaks).`
      );
      return;
    }
    if (!fs.statSync(targetPath).isDirectory()) {
      console.error(`FAIL: target must be a skill directory or .json spec: ${targetPath}`);
      process.exit(1);
    }
    const summary = validateSkillDir(targetPath, path.basename(targetPath), fail);
    if (errors.length > 0) {
      console.error(`FAIL (${errors.length} error(s)):`);
      for (const e of errors) console.error(`  - ${e}`);
      process.exit(1);
    }
    console.log(
      `STRUCTURE VALID: Skill "${summary.name}" passed (desc=${summary.descLen} chars, body=${summary.words} words, refs=${summary.refCount}, scripts=${summary.scriptCount}, 0 leaks).`
    );
    return;
  }

  const skillsRoot = path.join(ROOT, "skills");
  if (!fs.existsSync(skillsRoot)) {
    fail("Missing skills/ directory");
  } else {
    const skillFolders = fs
      .readdirSync(skillsRoot, { withFileTypes: true })
      .filter((d) => d.isDirectory())
      .map((d) => d.name)
      .sort();

    const summaries = [];
    for (const folder of skillFolders) {
      const s = validateSkillDir(path.join(skillsRoot, folder), `skills/${folder}`, fail);
      if (s) summaries.push(s);
    }

    const pluginPath = path.join(ROOT, ".claude-plugin", "plugin.json");
    if (!fs.existsSync(pluginPath)) {
      fail("Missing .claude-plugin/plugin.json");
    } else {
      try {
        const pluginRaw = fs.readFileSync(pluginPath, "utf8");
        scanLeaks(".claude-plugin/plugin.json", pluginRaw, fail);
        const plugin = JSON.parse(pluginRaw);
        if (!plugin.name || !plugin.version || !plugin.description) {
          fail(".claude-plugin/plugin.json: missing name, version, or description");
        }
        if (!plugin.author || typeof plugin.author !== "object" || !plugin.author.name) {
          fail(".claude-plugin/plugin.json: author must be an object with name");
        }
        if (!Array.isArray(plugin.skills) || plugin.skills.length !== skillFolders.length) {
          fail(
            `.claude-plugin/plugin.json: skills array count (${plugin.skills?.length ?? 0}) must match skills/ count (${skillFolders.length})`
          );
        } else {
          for (const rel of plugin.skills) {
            if (!fs.existsSync(path.resolve(ROOT, rel))) {
              fail(`.claude-plugin/plugin.json: skill path does not exist "${rel}"`);
            }
          }
        }
      } catch (err) {
        fail(`.claude-plugin/plugin.json: invalid JSON (${err.message})`);
      }
    }

    const readmePath = path.join(ROOT, "README.md");
    if (!fs.existsSync(readmePath)) {
      fail("Missing README.md");
    } else {
      const readme = fs.readFileSync(readmePath, "utf8");
      scanLeaks("README.md", readme, fail);
      if (readme.includes("\u2014")) fail("README.md: contains forbidden em dash (\\u2014)");
      if (readme.includes("\u2013")) fail("README.md: contains forbidden en dash (\\u2013)");
      if (/\p{Extended_Pictographic}/u.test(readme)) fail("README.md: contains forbidden emoji");
      const linkRegex = /\]\((?!https?:\/\/|#|mailto:)([^)\s]+)\)/g;
      let lm;
      while ((lm = linkRegex.exec(readme)) !== null) {
        if (!fs.existsSync(path.resolve(ROOT, lm[1]))) {
          fail(`README.md: broken local link "${lm[1]}"`);
        }
      }
    }

    const evalPath = path.join(ROOT, "evals", "scenarios.md");
    if (fs.existsSync(evalPath)) {
      scanLeaks("evals/scenarios.md", fs.readFileSync(evalPath, "utf8"), fail);
    }

    if (errors.length > 0) {
      console.error(`FAIL (${errors.length} error(s)):`);
      for (const e of errors) console.error(`  - ${e}`);
      process.exit(1);
    }

    console.log(`SkillMaker Validator Summary (${summaries.length} skill(s)):`);
    for (const s of summaries) {
      console.log(
        `  ${s.name.padEnd(14)} | desc=${String(s.descLen).padStart(3)} chars | body=${String(s.words).padStart(4)} words | refs=${s.refCount}`
      );
    }
    console.log(
      `\nSTRUCTURE VALID: All checks passed (0 errors, 0 em/en dashes or emojis in README, 0 leaks).`
    );
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  main();
}
