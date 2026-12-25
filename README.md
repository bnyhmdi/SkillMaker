# SkillMaker

> **Do not just use AI. Teach AI how you want it to work.**
> A universal AI skill authoring assistant built around one standalone `SKILL.md` file that works in plain LLM web chats (ChatGPT, Gemini, Claude) and expands automatically with `references/`, `scripts/`, and `evals/` when used inside AI coding agents (Antigravity, Claude Code, Cursor, Codex).

[![Version: v0.9.0-beta.1](https://img.shields.io/badge/Version-v0.9.0--beta.1-f59e0b.svg)](#how-it-works)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Works In: Web Chat and AI Agents](https://img.shields.io/badge/Works_In-ChatGPT_%7C_Gemini_%7C_Claude_%7C_Antigravity_%7C_Cursor_%7C_Codex-6366f1.svg)](#installation)

---

## What Is SkillMaker?

SkillMaker is a single master skill that helps anyone build their own reusable AI skill from scratch, or audit and upgrade an existing `SKILL.md`.

Instead of relying on vague prompts or waiting for someone else to publish a skill for your exact workflow, SkillMaker acts as a skill architect: it researches your domain, interviews you with a few focused questions, extracts concrete rules from any references or examples you share, and produces a clean, operational `SKILL.md` that you can name freely and reuse across any AI platform.

---

## What Is It For?

SkillMaker is domain agnostic and built for both technical and non technical users across any field:

* **Visual and Creative Work:** Photo pose transfer from references (preserving subject identity, outfit, and lighting), personal graphic or UI design taste, photography grading, and video editing guidelines.
* **Writing and Content:** Personal writing voice, editorial guidelines, social posts, client proposals, and academic paper reviews.
* **Analysis and Education:** Financial spreadsheet auditing, math or language tutoring styles, and structured study coaching.
* **Engineering and Investigation:** Custom coding conventions, APK or software inspection workflows, QA checklists, and automation standards.

---

## Architecture: One Core File Plus Optional Agent Extensions

| Layer | File(s) | Intended Environment |
| :--- | :--- | :--- |
| **Core Foundation (100% Standalone)** | [`skills/skillmaker/SKILL.md`](skills/skillmaker/SKILL.md) | **Plain LLM Web Chats (ChatGPT, Gemini, Claude) and All Agents.** Download or copy this single file directly into chat with zero CLI, folder, or MCP setup. |
| **Agent Extensions (Auto Loaded)** | `skills/skillmaker/references/*.md`, [`scripts/validate.mjs`](scripts/validate.mjs), [`evals/scenarios.md`](evals/scenarios.md) | **AI Agents (Antigravity, Claude Code, Cursor, Codex)** with filesystem, terminal, or MCP access automatically load visual extraction rubrics, extended skill packaging, script security audits, and automated validation. |

---

## How It Works

SkillMaker never dumps a generic prompt on Turn 1. It runs a six stage adaptive process:

1. **Discovery and Goal Identification:** Clarifies what you want AI to do, who will use the skill, and where it will run (Web Chat, AI Agent, or both).
2. **Fundamental Domain Research:** Analyzes real world fundamentals and common failure modes of your domain before asking questions (for example, identity drift, hand anatomy, and lighting mismatch for photo pose transfer).
3. **Adaptive Q&A and Reference Collection:** Asks only 3 to 7 focused, domain specific questions (with smart defaults) and extracts concrete rules from any photos, sample outputs, or anti patterns you provide.
4. **Blueprint Confirmation Gate:** Presents the proposed skill name (your choice), trigger and skip conditions, output format (Single File `SKILL.md`, Extended Multi File Skill, or Universal System Prompt), and rule map for approval.
5. **Operational Construction:** Writes a 100% self contained skill with executable steps, hard boundaries, tool agnostic fallbacks, and Good vs. Bad examples (zero reliance on the authoring conversation).
6. **Dry Run Audit and Mode B Evolution:** Tests the generated skill against 3 realistic mini scenarios immediately, and supports **Mode B** anytime to diagnose and surgically improve an existing `SKILL.md` when real world edge cases appear.

---

## Installation

### Option 1: Plain LLM Web Chat (ChatGPT, Gemini, Claude Web, Zero Setup)
No installation, terminal, or MCP required:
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
Invoke `/skillmaker` in your agent (or attach `skills/skillmaker/SKILL.md` in plain Web Chat) and describe your goal:
```text
Help me build a reusable skill to change a photo's pose using a reference pose image while keeping the subject's face, outfit, and lighting consistent.
I want to use this skill in both Gemini Web and Antigravity.
```
Answer the short adaptive questions (or reply `"go default"`), review the Skill Blueprint, and receive your finished `SKILL.md` ready to copy or save.

### Upgrade an Existing Skill (Mode B)
Paste or attach your existing `SKILL.md` along with what went wrong in real use (or use [`prompts/en/03-evolve-existing-skill.txt`](prompts/en/03-evolve-existing-skill.txt)):
```text
Audit my attached SKILL.md using Mode B. When I tested it, the AI kept changing the lighting and ignored my negative rules. Fix the root cause without bloating the file.
```

Starter prompts for Web Chat, Agents, and Mode B are available in [`prompts/en/`](prompts/en/).

---

## Built In Skill Validator

Requires Node.js 18 or newer (zero external dependencies):
```bash
# Validate the SkillMaker repository itself
node scripts/validate.mjs

# Validate any custom skill folder you built with SkillMaker
node scripts/validate.mjs --target path/to/your-new-skill
```
The validator checks YAML frontmatter syntax, allowed `agentskills.io` keys, `description` length (`<= 1024` chars), lowercase folder to `name` matching, `references/*.md` link and orphan integrity, `plugin.json`, zero em dashes in `README.md`, and zero leaked secrets or personal paths.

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
│   └── validate.mjs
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
