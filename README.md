# SkillMaker

> **Do not just use AI. Teach AI how you want it to work.**
> A universal AI skill authoring roadmap built around one standalone `SKILL.md` file. It learns directly from your conversation to create or improve custom skills for anything AI can help with, runs automatically on its own in plain LLM web chats (ChatGPT, Gemini, Claude), and automatically unlocks `references/`, `scripts/`, and `evals/` when used inside AI agents (Antigravity, Claude Code, Cursor, Codex).

[![Version: v0.1.0-beta.1](https://img.shields.io/badge/Version-v0.1.0--beta.1-f59e0b.svg)](#how-it-works)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Works In: Web Chat and AI Agents](https://img.shields.io/badge/Works_In-ChatGPT_%7C_Gemini_%7C_Claude_%7C_Antigravity_%7C_Cursor_%7C_Codex-6366f1.svg)](#installation)

---

## What Is SkillMaker?

SkillMaker is a single master skill that acts as a **roadmap for AI itself**. Instead of forcing users to learn technical modes or rigid forms, SkillMaker teaches AI how to learn directly from natural conversation with you: understanding your goal, respecting the real boundaries of the AI model, researching fundamentals, extracting your preferences from examples, and turning all of it into a reusable, self contained `SKILL.md` with any name you choose.

Whether you want to create a brand new skill from an idea or improve an existing `SKILL.md` that is misbehaving, SkillMaker detects what you need automatically from the conversation.

---

## What Is It For?

SkillMaker is **not limited to software engineers, designers, editors, or writers**. It is built for **anything you want to teach an AI to do reliably**, limited only by what the AI model itself can do:

* **Everyday and Personal Use:** Study coaching, habit planning, travel or meal organization, decision frameworks, and personal communication standards.
* **Creative and Visual Tasks:** Photo pose transfer from references (preserving identity, outfit, and lighting), personal aesthetic or layout taste, story and novel continuity rules, and video or audio guidance.
* **Knowledge, Business, and Analysis:** Research workflows, spreadsheet or financial checks, customer reply playbooks, tutoring styles, and presentation structure.
* **Technical and Agent Workflows:** Custom coding standards, software or APK inspection workflows, QA checklists, and local automation.

---

## Automatic Environment Adaptation (Instruction Portability vs. Runtime Compatibility)

You never need to switch modes manually. SkillMaker adapts automatically to whatever environment it is placed in, while staying honest about the difference between **instruction portability** (an AI can read and follow `SKILL.md`) and **runtime compatibility** (auto discovery, local files, and script execution):

| Environment | What Gets Loaded Automatically | What Works | Honest Limitations |
| :--- | :--- | :--- | :--- |
| **Plain LLM Web Chat** (ChatGPT, Gemini, Claude Web) | Only [`skills/skillmaker/SKILL.md`](skills/skillmaker/SKILL.md) (100% standalone) | Full conversation driven discovery, Skill Profile extraction, Blueprint confirmation, copy ready `SKILL.md`, and in chat dry run check. | Does not auto register permanent skills across new chats or run local scripts; upload or paste the file when starting a chat. |
| **AI Coding Agents** (Antigravity, Claude Code, Cursor, Codex) | Full SkillMaker workspace (`SKILL.md` plus `references/`, [`scripts/validate.mjs`](scripts/validate.mjs), [`evals/scenarios.md`](evals/scenarios.md)) | Auto triggers `/skillmaker`, writes real skill folders, extracts multi example profiles, audits script safety, and validates structure via CLI. | Output quality still depends on the active AI model and connected tools. |

---

## How It Works

SkillMaker never dumps a generic template on Turn 1. Everything flows naturally through six adaptive stages:

1. **Understand the Goal and Model Boundaries:** Learns what you want AI to do from natural conversation and stays honest about what the target AI model can and cannot perform natively.
2. **Research Domain Fundamentals:** Checks real world fundamentals and common failure modes before interviewing, labeling evidence honestly as `[OBSERVED]`, `[INFERRED]`, `[ASSUMPTION]`, or `[UNKNOWN]`.
3. **Natural Adaptive Q&A and Skill Profile Extraction:** Asks a few focused questions (with smart defaults), resolves conflicting preferences explicitly, and summarizes a confidence scored **Draft Skill Profile** (`high | medium | low`) from any examples you share so you can correct it first.
4. **Blueprint Confirmation Gate:** Confirms the skill name, trigger and skip rules, core workflow, and best fit output shape (**Standalone `SKILL.md`**, **Extended Agent Skill**, or **Platform Specific Instruction Prompt** for Custom GPTs, Gemini Gems, or Claude Projects).
5. **Self Contained Construction:** Writes operational, step by step rules with zero dependence on the authoring chat, capability aware fallbacks, safety boundaries, and concrete Good vs. Bad examples.
6. **Dry Run Check and Honest 5 Tier Status:** Tests the skill on 3 realistic mini scenarios and reports exact verification status (`STRUCTURE VALID`, `DRY-RUN PASSED`, `BEHAVIOR TESTED`, `REGRESSION TESTED`, or `NOT VERIFIED`). If you share an existing skill later, SkillMaker automatically diagnoses failures, patches surgically, and checks for regressions.

---

## Installation

### Option 1: Plain LLM Web Chat (ChatGPT, Gemini, Claude Web, Zero Setup)
No CLI, folders, or MCP required:
1. Open [`skills/skillmaker/SKILL.md`](skills/skillmaker/SKILL.md) on GitHub and click **Raw** or **Download**.
2. Upload or paste that single file into ChatGPT, Gemini, or Claude.
3. Start chatting naturally about the skill you want to create or improve (or use [`prompts/en/01-web-chat-create-skill.txt`](prompts/en/01-web-chat-create-skill.txt)).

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

### Create a New Skill Naturally
Attach `skills/skillmaker/SKILL.md` in plain Web Chat (or invoke `/skillmaker` in an agent) and talk normally:
```text
Help me build a reusable skill so AI can change a photo's pose from a reference image while keeping the person's face, outfit, and lighting consistent.
I want to use this skill in both Gemini Web and Antigravity.
```
Answer the short questions (or reply `"go default"`), review your Skill Profile and Blueprint, and get your finished `SKILL.md`.

### Improve an Existing Skill Naturally
Simply share your existing `SKILL.md` and tell SkillMaker what went wrong:
```text
Here is my current SKILL.md. When I used it, the AI ignored my lighting rules and sounded too robotic. Fix what is causing that without breaking what already works.
```

Optional starter prompts are in [`prompts/en/`](prompts/en/).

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
