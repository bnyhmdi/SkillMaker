# SkillMaker

> **Do not just use AI. Teach AI how you want it to work.**
> A universal AI skill authoring assistant built around one standalone `SKILL.md` file. It is instruction portable across plain LLM web chats (ChatGPT, Gemini, Claude) and automatically expands with `references/`, `scripts/`, and `evals/` inside AI coding agents (Antigravity, Claude Code, Cursor, Codex).

[![Version: v0.1.0-beta.1](https://img.shields.io/badge/Version-v0.1.0--beta.1-f59e0b.svg)](#how-it-works)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Works In: Web Chat and AI Agents](https://img.shields.io/badge/Works_In-ChatGPT_%7C_Gemini_%7C_Claude_%7C_Antigravity_%7C_Cursor_%7C_Codex-6366f1.svg)](#installation)

---

## What Is SkillMaker?

SkillMaker is a single master skill that helps anyone design, build, and evolve their own reusable AI skill from scratch, or audit and improve an existing `SKILL.md`.

Instead of relying on vague one off prompts or waiting for someone else to build a skill for your workflow, SkillMaker acts as a skill architect: it researches your domain with clear evidence labels, asks focused adaptive questions, extracts a confidence scored **Skill Profile** from your examples or references for you to correct, and compiles a clean, operational `SKILL.md` that you can name freely and reuse across AI tools.

---

## What Is It For?

SkillMaker is domain agnostic and works for both technical and non technical users in any field:

* **Visual and Creative Work:** Photo pose transfer from references (preserving subject identity, outfit, and lighting), personal graphic or UI design taste, photography grading, and video editing guidelines.
* **Writing and Fiction:** Novel writing rules (POV, continuity bible, character voice), personal editorial voice, social posts, client proposals, and academic reviews.
* **Analysis and Education:** Financial spreadsheet auditing, math or language tutoring methodology, and structured study coaching.
* **Engineering and Investigation:** Custom coding conventions, lawful APK or software inspection workflows, QA rubrics, and automation standards.

---

## Instruction Portability vs. Runtime Compatibility

SkillMaker separates **instruction portability** (an AI can read and follow the rules in `SKILL.md`) from **runtime compatibility** (auto discovery, local file writes, and script execution):

| Environment | Layer Used | What Works Automatically | Honest Limitations |
| :--- | :--- | :--- | :--- |
| **Plain LLM Web Chat** (ChatGPT, Gemini, Claude Web) | [`skills/skillmaker/SKILL.md`](skills/skillmaker/SKILL.md) (Single File) | Reads and follows the full 6 stage workflow directly in chat; outputs copy ready Markdown or platform prompts. | Does not auto register permanent skills across sessions or execute local scripts; attach or paste when starting a chat. |
| **AI Coding Agents** (Antigravity, Claude Code, Cursor, Codex) | `SKILL.md` plus auto loaded `references/`, [`scripts/validate.mjs`](scripts/validate.mjs), [`evals/scenarios.md`](evals/scenarios.md) | Auto triggers `/skillmaker`, writes real skill folders, extracts multi example profiles, runs script safety checks, and validates output via CLI. | Behavior quality still depends on the active LLM model and available host tools. |

---

## How It Works

SkillMaker never dumps a generic template on Turn 1. It follows six adaptive stages:

1. **Discovery and Goal Identification:** Clarifies the exact job, target users, and target AI environment without forcing engineering templates onto non technical domains.
2. **Fundamental Domain Research:** Verifies real world fundamentals and failure modes before interviewing, labeling claims honestly as `[OBSERVED]`, `[INFERRED]`, `[ASSUMPTION]`, or `[UNKNOWN]`.
3. **Dynamic Q&A and Skill Profile Extraction:** Starts lean (typically 3 to 7 targeted questions with smart defaults), resolves conflicting preferences explicitly, and generates a structured **Draft Skill Profile** with `confidence: high | medium | low` from your liked and disliked references so you can correct it before construction.
4. **Blueprint Confirmation Gate:** Presents the skill name (your choice), trigger and skip conditions, rule map, and three clear output formats:
   * **Standalone Skill (`SKILL.md`):** Default for maximum instruction portability.
   * **Extended Agent Skill:** `SKILL.md` plus `references/`, optional `scripts/`, `assets/`, and `evals/` for complex agent workflows.
   * **Platform Specific Instruction Prompt:** Trimmed configuration prompt ready for ChatGPT Custom GPTs, Gemini Gems, or Claude Projects.
5. **Operational Construction:** Produces a 100% self contained skill (zero dependence on the authoring chat) with executable steps, hard boundaries, capability aware fallbacks, and Good vs. Bad behavioral examples.
6. **Dry Run Audit and Honest 5 Tier Status:** Runs a 3 case sanity simulation and reports honest verification statuses (`STRUCTURE VALID`, `DRY-RUN PASSED`, `BEHAVIOR TESTED`, `REGRESSION TESTED`, `NOT VERIFIED`). Supports **Mode B** anytime to diagnose and surgically evolve existing skills with regression checks.

---

## Installation

### Option 1: Plain LLM Web Chat (ChatGPT, Gemini, Claude Web, Zero Setup)
No CLI, folder setup, or MCP required:
1. Open [`skills/skillmaker/SKILL.md`](skills/skillmaker/SKILL.md) on GitHub and click **Raw** or **Download**.
2. Upload the `SKILL.md` file (or paste its contents) into ChatGPT, Gemini, or Claude.
3. Describe the custom skill you want to create in your preferred language, or paste [`prompts/en/01-web-chat-create-skill.txt`](prompts/en/01-web-chat-create-skill.txt).

### Option 2: Universal Skills CLI (Recommended for Agents)
```bash
npx skills add bnyhmdi/SkillMaker
```

### Option 3: Google Antigravity
Copy `skills/skillmaker` into your global or workspace skills folder:
* **Global (macOS / Linux):** `~/.gemini/config/skills/skillmaker/`
* **Workspace (project scoped):** `.agents/skills/skillmaker/`
* **Global (Windows PowerShell):**
```powershell
git clone https://github.com/bnyhmdi/SkillMaker.git
Copy-Item -Recurse -Force .\SkillMaker\skills\skillmaker "$env:USERPROFILE\.gemini\config\skills\skillmaker"
```

### Option 4: Claude Code, Cursor, Codex, or OpenCode
* **Claude Code Plugin:** Manifest included at `.claude-plugin/plugin.json`.
* **Manual Copy:** Copy `skills/skillmaker` into `~/.claude/skills/`, `.cursor/skills/`, or `.agents/skills/`.

---

## How to Use

### Create a New Skill (Mode A)
Invoke `/skillmaker` in your agent (or attach `skills/skillmaker/SKILL.md` in Web Chat) and describe your goal:
```text
Help me build a reusable skill to change a photo's pose using a reference pose image while keeping the subject's face, outfit, and lighting consistent.
I want to use this skill in both Gemini Web and Antigravity.
```
Review the extracted Skill Profile and Skill Blueprint, adjust anything you want (or reply `"go default"`), and receive your finished `SKILL.md`.

### Upgrade an Existing Skill (Mode B)
Paste or attach your existing `SKILL.md` along with a real failure example (or use [`prompts/en/03-evolve-existing-skill.txt`](prompts/en/03-evolve-existing-skill.txt)):
```text
Audit my attached SKILL.md using Mode B. When I tested it, the AI kept changing the lighting and ignored my negative rules. Fix the root cause and verify no regressions.
```

Starter prompts for Web Chat, Agents, and Mode B are available in [`prompts/en/`](prompts/en/).

---

## Built In Skill Validator and Tests

Requires Node.js 18 or newer (zero external dependencies):
```bash
# Validate the SkillMaker repository itself
node scripts/validate.mjs

# Run the native validator unit test suite
node --test scripts/validate.test.mjs

# Validate any custom skill folder you built with SkillMaker
node scripts/validate.mjs --target path/to/your-new-skill
```
The validator verifies strict YAML frontmatter (no tabs, closed quotes, allowed `agentskills.io` keys), `description` length (`<= 1024` chars), lowercase folder to `name` match, `SKILL.md` size ceiling, `references/` and `scripts/` link integrity, dangerous shell command patterns (`curl | sh`, `rm -rf /`, `eval`), `plugin.json`, zero em dashes or en dashes or emojis in `README.md`, and zero leaked secrets or personal paths.

---

## Repository Structure

```text
SkillMaker/
├── .claude-plugin/
│   └── plugin.json
├── .github/
│   └── workflows/
│       └── validate.yml
├── evals/
│   └── scenarios.md
├── prompts/
│   └── en/
│       ├── 01-web-chat-create-skill.txt
│       ├── 02-agent-create-skill.txt
│       └── 03-evolve-existing-skill.txt
├── scripts/
│   ├── validate.mjs
│   └── validate.test.mjs
├── skills/
│   └── skillmaker/
│       ├── SKILL.md
│       └── references/
│           ├── visual-example-extraction.md
│           ├── extended-skill-packaging.md
│           └── eval-and-evolution.md
├── LICENSE
└── README.md
```

---

## License

MIT License. Copyright (c) 2026 [JanuarcProject](https://github.com/JanuarcProject). See [LICENSE](LICENSE).
