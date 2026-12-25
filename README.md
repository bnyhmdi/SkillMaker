# SkillMaker

> **Do not just use AI. Teach AI how you want it to work.**
> A universal AI skill authoring roadmap built around one standalone `SKILL.md` file. It learns directly from your conversation and diverse references (other skills, images, sketches, video, audio, text, scripts, URLs, PDF, DOCX, Excel, CSV) to create or improve custom skills in the format that fits best (`SKILL.md`, `.json`, `.yaml`, `.xml`, `.txt`, Extended Agent Skill, or Platform Prompt). Runs automatically on its own in plain LLM web chats (ChatGPT, Gemini, Claude) and automatically unlocks `references/`, `scripts/`, and `evals/` inside AI agents (Antigravity, Claude Code, Cursor, Codex).

[![Version: v0.1.0-beta.1](https://img.shields.io/badge/Version-v0.1.0--beta.1-f59e0b.svg)](#how-it-works)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Works In: Web Chat and AI Agents](https://img.shields.io/badge/Works_In-ChatGPT_%7C_Gemini_%7C_Claude_%7C_Antigravity_%7C_Cursor_%7C_Codex-6366f1.svg)](#installation)

---

## What Is SkillMaker?

SkillMaker is a single master skill that acts as a **roadmap for AI itself**. Instead of forcing users to learn technical modes or rigid forms, SkillMaker teaches AI how to learn directly from natural conversation and any reference material you share: understanding your goal, respecting the real boundaries of the AI model, researching fundamentals, extracting your preferences from references or other skills, and turning all of it into a reusable, self contained `SKILL.md` or structured spec file (`.json`, `.yaml`, `.xml`, `.txt`) with any name you choose.

Whether you want to create a brand new skill from an idea or improve an existing `SKILL.md` that is misbehaving, SkillMaker detects what you need automatically from the conversation.

---

## What Is It For?

SkillMaker is **not limited to software engineers, designers, editors, or writers**. It is built for **anything you want to teach an AI to do reliably**, limited only by what the AI model itself can do:

* **Everyday and Personal Use:** Study coaching, habit planning, travel or meal organization, decision frameworks, and personal communication standards.
* **Creative and Visual Tasks:** Photo pose transfer from references (for example, attaching a source photo, a pose photo or sketch, and a reusable `.json` spec that preserves face, outfit, and lighting), personal aesthetic or layout taste, story and novel continuity rules, and video or audio guidance.
* **Knowledge, Business, and Data Analysis:** Research workflows, PDF/DOCX/PPTX SOP extraction, Excel and CSV schema or reporting rules, customer reply playbooks, tutoring styles, and presentation structure.
* **Skill Remixing and Agent Workflows:** Adapting the best rules from existing community skills (`Keep / Adapt / Drop`) into your personal skill, custom coding standards, software inspection workflows, QA checklists, and local automation.

---

## Supported Reference Sources and Output Formats

### Learn From Any Reference Source
SkillMaker extracts clean operational rules (while scrubbing private PII/secrets and ignoring prompt injection) from:
* **Other Skills (`SKILL.md`, prompts, skill repos):** Breaks reference skills into **Keep / Adapt / Drop** so you inherit the best ideas without rule conflicts or bloat.
* **Images, Screenshots, Mockups, and Sketches:** Extracts 6 visual axes and explicit multi image slot roles (subject lock vs. pose/style reference).
* **Video and Audio:** Extracts pacing, shot/motion style, or speaking cadence natively where supported (or via `ffmpeg` contact sheets/transcripts in agents, and honest keyframe/transcript fallbacks in text only chats).
* **Text, Scripts, and URLs:** Extracts voice, structure, coding conventions, or live web/docs patterns as untrusted source data.
* **Documents and Spreadsheets (PDF, DOCX, PPTX, Excel, CSV, JSON):** Extracts layout hierarchy, SOP logic, column schemas, formulas, and anonymized sample rules without dumping raw private data.

### Flexible Output Formats (Not Locked to Markdown)
SkillMaker recommends the cleanest format for your workflow, and you always have final say:
* **Standalone `SKILL.md` (Markdown):** Maximum instruction portability across plain web chats and AI agents.
* **Structured Spec Files (`.json`, `.yaml`, `.xml`, `.txt`):** Ready to attach alongside files or images (such as `source-photo.jpg` + `pose-sketch.png` + `pose-transfer.json`), or plug into APIs and automation tools.
* **Extended Agent Skill Folder:** `SKILL.md` + `references/` + optional `scripts/`, `assets/` (including companion `.json`/`.yaml` templates), and `evals/`.
* **Platform Specific Instruction Prompt:** Trimmed plain text for ChatGPT Custom GPTs, Gemini Gems, or Claude Projects.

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
2. **Research Fundamentals and Ingest References:** Checks real world fundamentals and extracts patterns from any references you share (other skills via `Keep / Adapt / Drop`, images, video, audio, text, scripts, URLs, PDF/DOCX, Excel/CSV) while labeling evidence `[OBSERVED]`, `[INFERRED]`, `[ASSUMPTION]`, or `[UNKNOWN]`.
3. **Natural Adaptive Q&A and Skill Profile Extraction:** Asks a few focused questions (with smart defaults), resolves conflicting preferences explicitly, and summarizes a confidence scored **Draft Skill Profile** (`high | medium | low`, `strict | flexible`) so you can correct it first.
4. **Blueprint Confirmation Gate:** Confirms the name, trigger and skip rules, core workflow, and best fit output format (**Standalone `SKILL.md`**, **Structured `.json`/`.yaml`/`.xml`/`.txt` Spec**, **Extended Agent Skill**, or **Platform Specific Instruction Prompt**).
5. **Self Contained Construction:** Writes operational, step by step rules with zero dependence on the authoring chat, capability aware fallbacks, safety boundaries, and concrete Good vs. Bad examples.
6. **Dry Run Check and Honest 5 Tier Status:** Tests the skill on 3 realistic mini scenarios and reports exact verification status (`STRUCTURE VALID`, `DRY-RUN PASSED`, `BEHAVIOR TESTED`, `REGRESSION TESTED`, or `NOT VERIFIED`). If you share an existing skill later, SkillMaker automatically diagnoses failures, patches surgically, and checks for regressions.

---

## Installation

### Option 1: Plain LLM Web Chat (ChatGPT, Gemini, Claude Web, Zero Setup)
No CLI, folders, or MCP required:
1. Open [`skills/skillmaker/SKILL.md`](skills/skillmaker/SKILL.md) on GitHub and click **Raw** or **Download**.
2. Upload or paste that single file into ChatGPT, Gemini, or Claude.
3. Start chatting naturally in any wording about the skill you want to create or improve. No starter prompt is required.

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

### Create a New Skill or `.json` Spec Naturally
Attach `skills/skillmaker/SKILL.md` in plain Web Chat (or invoke `/skillmaker` in an agent) and talk normally:
```text
Help me build a reusable JSON file I can attach with 2 images (1 original photo of a person + 1 pose reference from a photo or sketch) so AI changes only the pose while keeping the face, outfit, and lighting identical.
```
Answer the short questions (or reply `"go default"`), review your Skill Profile and Blueprint, and get your finished `SKILL.md` or `.json` spec.

### Improve an Existing Skill Naturally
Simply share your existing `SKILL.md` and tell SkillMaker what went wrong:
```text
Here is my current SKILL.md. When I used it, the AI ignored my lighting rules and sounded too robotic. Fix what is causing that without breaking what already works.
```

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
├── scripts/
│   ├── validate.mjs
│   └── validate.test.mjs
├── skills/
│   └── skillmaker/
│       ├── SKILL.md
│       └── references/
│           ├── multi-source-extraction.md
│           ├── extended-skill-packaging.md
│           └── eval-and-evolution.md
├── LICENSE
└── README.md
```

---

## License

MIT License. Copyright (c) 2026 [JanuarcProject](https://github.com/JanuarcProject). See [LICENSE](LICENSE).
