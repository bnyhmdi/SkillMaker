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

const LEAK_PATTERNS = [
  { label: "Windows personal user path", regex: /C:\\Users\\[A-Za-z0-9._-]+/i },
  { label: "Unix personal home path", regex: /\/Users\/[A-Za-z0-9._-]+\// },
  { label: "OpenAI-style secret key", regex: /\bsk-[A-Za-z0-9]{20,}\b/ },
  { label: "GitHub PAT token", regex: /\bghp_[A-Za-z0-9]{20,}\b/ },
  { label: "Google API key", regex: /\bAIza[0-9A-Za-z_-]{20,}\b/ },
];

const errors = [];
const fail = (msg) => errors.push(msg);

function parseFrontmatter(content, filePath) {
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

  for (const rawLine of lines) {
    if (!rawLine.trim() || rawLine.trim().startsWith("#")) continue;
    const indent = rawLine.length - rawLine.trimStart().length;
    if (indent === 0) {
      const m = rawLine.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
      if (!m) {
        fail(`${filePath}: malformed frontmatter line "${rawLine}"`);
        continue;
      }
      const [, key, rest] = m;
      if (!ALLOWED_KEYS.has(key)) {
        fail(`${filePath}: disallowed frontmatter key "${key}"`);
      }
      currentKey = key;
      if (rest === ">-" || rest === "|" || rest === ">") {
        blockMode = rest;
        fields[key] = "";
      } else {
        blockMode = null;
        fields[key] = rest.replace(/^["']|["']$/g, "");
      }
    } else if (currentKey && blockMode) {
      fields[currentKey] = fields[currentKey]
        ? `${fields[currentKey]} ${rawLine.trim()}`
        : rawLine.trim();
    }
  }
  return { fields, body };
}

function scanLeaks(filePath, content) {
  for (const { label, regex } of LEAK_PATTERNS) {
    if (regex.test(content)) {
      fail(`${filePath}: potential sensitive leak detected (${label})`);
    }
  }
}

function validateSkillDir(skillDir, relLabel) {
  const skillMdPath = path.join(skillDir, "SKILL.md");
  if (!fs.existsSync(skillMdPath)) {
    fail(`${relLabel}: missing SKILL.md`);
    return null;
  }
  const content = fs.readFileSync(skillMdPath, "utf8");
  scanLeaks(`${relLabel}/SKILL.md`, content);
  const parsed = parseFrontmatter(content, `${relLabel}/SKILL.md`);
  if (!parsed) return null;

  const { fields, body } = parsed;
  const folderName = path.basename(skillDir);
  if (!fields.name) {
    fail(`${relLabel}/SKILL.md: missing required "name"`);
  } else {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(fields.name)) {
      fail(`${relLabel}/SKILL.md: "name" must be lowercase kebab-case (got "${fields.name}")`);
    }
    if (fields.name !== folderName) {
      fail(`${relLabel}/SKILL.md: "name" ("${fields.name}") must match folder ("${folderName}")`);
    }
  }
  if (!fields.description) {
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
    linkedRefs.add(refRel);
    const fullRef = path.join(skillDir, refRel);
    if (!fs.existsSync(fullRef)) {
      fail(`${relLabel}/SKILL.md: broken reference link "${refRel}"`);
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
      scanLeaks(`${relLabel}/${refRel}`, fs.readFileSync(path.join(refsDir, f), "utf8"));
    }
  }

  const words = body.trim().split(/\s+/).filter(Boolean).length;
  return {
    name: fields.name || folderName,
    descLen: (fields.description || "").length,
    words,
    refCount,
  };
}

function main() {
  const args = process.argv.slice(2);
  const targetIdx = args.indexOf("--target");

  // Mode 1: Validate a specific user-generated skill directory
  if (targetIdx !== -1) {
    const targetArg = args[targetIdx + 1];
    if (!targetArg) {
      console.error("Usage: node scripts/validate.mjs --target <path-to-skill-dir>");
      process.exit(1);
    }
    const targetDir = path.resolve(process.cwd(), targetArg);
    if (!fs.existsSync(targetDir) || !fs.statSync(targetDir).isDirectory()) {
      console.error(`FAIL: target directory not found: ${targetDir}`);
      process.exit(1);
    }
    const summary = validateSkillDir(targetDir, path.basename(targetDir));
    if (errors.length > 0) {
      console.error(`FAIL (${errors.length} error(s)):`);
      for (const e of errors) console.error(`  - ${e}`);
      process.exit(1);
    }
    console.log(
      `PASS: Skill "${summary.name}" is valid (desc=${summary.descLen} chars, body=${summary.words} words, refs=${summary.refCount}, 0 leaks).`
    );
    return;
  }

  // Mode 2: Validate the SkillMaker repository itself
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
      const s = validateSkillDir(path.join(skillsRoot, folder), `skills/${folder}`);
      if (s) summaries.push(s);
    }

    // Validate .claude-plugin/plugin.json
    const pluginPath = path.join(ROOT, ".claude-plugin", "plugin.json");
    if (!fs.existsSync(pluginPath)) {
      fail("Missing .claude-plugin/plugin.json");
    } else {
      try {
        const pluginRaw = fs.readFileSync(pluginPath, "utf8");
        scanLeaks(".claude-plugin/plugin.json", pluginRaw);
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
            const p = path.resolve(ROOT, rel);
            if (!fs.existsSync(p)) {
              fail(`.claude-plugin/plugin.json: skill path does not exist "${rel}"`);
            }
          }
        }
      } catch (err) {
        fail(`.claude-plugin/plugin.json: invalid JSON (${err.message})`);
      }
    }

    // Validate README.md (0 em dashes + valid local links)
    const readmePath = path.join(ROOT, "README.md");
    if (!fs.existsSync(readmePath)) {
      fail("Missing README.md");
    } else {
      const readme = fs.readFileSync(readmePath, "utf8");
      scanLeaks("README.md", readme);
      if (readme.includes("\u2014")) {
        fail("README.md: contains forbidden em dash (\\u2014)");
      }
      const linkRegex = /\]\((?!https?:\/\/|#|mailto:)([^)\s]+)\)/g;
      let lm;
      while ((lm = linkRegex.exec(readme)) !== null) {
        const target = path.resolve(ROOT, lm[1]);
        if (!fs.existsSync(target)) {
          fail(`README.md: broken local link "${lm[1]}"`);
        }
      }
    }

    // Validate prompts/en sequential 01..NN
    const promptsDir = path.join(ROOT, "prompts", "en");
    let promptCount = 0;
    if (fs.existsSync(promptsDir)) {
      const promptFiles = fs
        .readdirSync(promptsDir)
        .filter((f) => f.endsWith(".txt"))
        .sort();
      promptCount = promptFiles.length;
      promptFiles.forEach((f, idx) => {
        const expectedPrefix = String(idx + 1).padStart(2, "0") + "-";
        if (!f.startsWith(expectedPrefix)) {
          fail(`prompts/en/${f}: expected sequential prefix "${expectedPrefix}"`);
        }
        scanLeaks(`prompts/en/${f}`, fs.readFileSync(path.join(promptsDir, f), "utf8"));
      });
    }

    // Scan evals
    const evalPath = path.join(ROOT, "evals", "scenarios.md");
    if (fs.existsSync(evalPath)) {
      scanLeaks("evals/scenarios.md", fs.readFileSync(evalPath, "utf8"));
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
      `\nPASS: All validation checks succeeded (0 errors, ${promptCount} sequential prompts, 0 em dashes in README, 0 leaks).`
    );
  }
}

main();
