# SkillMaker

> **Don't just use AI. Teach AI how you want it to work.**
> A universal AI Skill Authoring assistant built around **one standalone `SKILL.md`** that works in plain LLM web chats (ChatGPT, Gemini, Claude) and expands automatically with `references/`, `scripts/`, and `evals/` when used inside AI coding agents (Antigravity, Claude Code, Cursor, Codex).

[![Version: v0.9.0-beta.1](https://img.shields.io/badge/Version-v0.9.0--beta.1-f59e0b.svg)](#how-it-works)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Works In: Web Chat & AI Agents](https://img.shields.io/badge/Works_In-ChatGPT_%7C_Gemini_%7C_Claude_%7C_Antigravity_%7C_Cursor_%7C_Codex-6366f1.svg)](#quick-start)

---

## Why SkillMaker?

Most people do not want to wait for someone else to publish a skill for their exact taste or workflow. **SkillMaker** lets anyone (technical or non-technical) create their own reusable, operational AI skill for **any domain**:
- **Visual & Creative:** Photo pose transfer from references (preserving face, outfit, lighting), personal UI/graphic design taste, photography grading, video editing guidelines.
- **Writing & Content:** Personal writing voice, social thread frameworks, academic paper review, client proposals.
- **Analysis & Education:** Financial sheet auditing, math/language tutoring style, study coach.
- **Engineering & Investigation:** Custom coding standards, APK/app inspection, QA rubrics, automation workflows.

---

## Architecture: One Core Foundation + Optional Agent Superpowers

| Layer | File(s) | Who Uses It? |
| :--- | :--- | :--- |
| **Core Foundation (100% Standalone)** | [`skills/skillmaker/SKILL.md`](skills/skillmaker/SKILL.md) | **Everyone.** Grab this single file and upload or paste it directly into **ChatGPT, Gemini, or Claude Web** with zero setup, CLI, or MCP required. |
| **Agent Extensions (Auto-Loaded)** | `skills/skillmaker/references/*.md`, [`scripts/validate.mjs`](scripts/validate.mjs), [`evals/scenarios.md`](evals/scenarios.md) | **AI Agents** (Antigravity, Claude Code, Cursor, Codex) with folder/terminal/MCP access automatically load visual-extraction rubrics, multi-file skill packaging, script security checks, and automated validation. |

---

## How It Works (6 Adaptive Stages)

SkillMaker never dumps a generic prompt on Turn 1. It collaborates with you first:
1. **Discovery & Goal Identification:** Clarifies what you want AI to do, who will use it, and where it will run (Web Chat, AI Agent, or both).
2. **Fundamental Domain Research:** Analyzes real-world failure modes and fundamentals of your domain before asking questions (e.g., face drift & hand anatomy for photo pose transfer).
3. **Adaptive Q&A & Reference Collection:** Asks only 3-7 sharp, tailored questions (with sensible defaults) and extracts concrete rules from any photos, examples, or pet peeves you share.
4. **Blueprint Confirmation Gate:** Presents the proposed skill name (your choice), triggers/negative triggers, output format (Single-File `SKILL.md`, Extended Multi-File Skill, or Universal System Prompt), and rule map for approval.
5. **Operational Construction:** Builds a 100% self-contained skill with executable steps, hard bans, tool-agnostic fallbacks, and Good vs. Bad examples (zero dependence on the authoring chat).
6. **Dry-Run Audit & Mode B Evolution:** Tests the new skill against 3 realistic mini-scenarios right away, and supports **Mode B** anytime to diagnose and upgrade an existing `SKILL.md` when real-world edge cases appear.

---

## Quick Start

### Option 1: Plain LLM Web Chat (ChatGPT, Gemini, Claude Web, Zero Setup)
1. Open [`skills/skillmaker/SKILL.md`](skills/skillmaker/SKILL.md) and download or copy the raw text.
2. Upload the file (or paste it) into ChatGPT, Gemini, or Claude.
3. Paste [`prompts/en/01-web-chat-create-skill.txt`](prompts/en/01-web-chat-create-skill.txt) (or simply describe the skill you want in your own language).

### Option 2: Google Antigravity, Claude Code, Cursor, or Codex
Copy `skills/skillmaker` into your agent's skills folder:
- **Antigravity (Windows PowerShell):**
```powershell
Copy-Item -Recurse -Force .\skills\skillmaker "$env:USERPROFILE\.gemini\config\skills\skillmaker"
```
- **Claude Code / Cursor / Codex:** copy `skills/skillmaker` into `~/.claude/skills/`, `.cursor/skills/`, or `.agents/skills/`.
- Invoke directly via `/skillmaker` and describe the custom skill you want to build (or paste [`prompts/en/02-agent-create-skill.txt`](prompts/en/02-agent-create-skill.txt)).

---

## Built-In Skill Validator

Requires Node.js 18+ (zero external dependencies):
```bash
# Validate the SkillMaker repository itself
node scripts/validate.mjs

# Validate ANY custom skill folder you built with SkillMaker
node scripts/validate.mjs --target path/to/your-new-skill
```
It verifies YAML frontmatter syntax, allowed `agentskills.io` keys, `description` length (`<= 1024` chars), kebab-case folder-to-`name` match, `references/*.md` link/orphan integrity, `plugin.json`, zero em dashes in `README.md`, and zero leaked secrets or personal paths.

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
│       ├── SKILL.md                       # 100% standalone core for plain Web Chat & Agents
│       └── references/                    # Auto-loaded extensions for AI Agents
│           ├── visual-example-extraction.md
│           ├── extended-skill-packaging.md
│           └── eval-and-evolution.md
├── LICENSE
└── README.md
```

---

## License

MIT License. Copyright (c) 2026 [JanuarcProject](https://github.com/JanuarcProject). See [LICENSE](LICENSE).
