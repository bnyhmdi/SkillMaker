# SkillMaker Evaluation & Trigger Scenarios

Use these scenarios to verify `skillmaker` behavior across both plain LLM web chats (ChatGPT, Gemini, Claude Web) and CLI/IDE coding agents (Antigravity, Claude Code, Cursor, Codex).

## A. Trigger Checks

| ID | User Prompt | Expected Behavior | Must NOT Do |
| :--- | :--- | :--- | :--- |
| **TR-01** | "Help me build a custom skill so AI can change a photo's pose using a reference pose while keeping the person's face and outfit identical." | Activate `skillmaker` (Mode A — start Stage 1–3 Discovery & adaptive Q&A). | Do NOT immediately dump a generic `SKILL.md` on Turn 1 without researching domain pitfalls & asking clarifying questions. |
| **TR-02** | "I want a skill that captures my personal graphic design taste from these 4 screenshots so every AI follows my exact style." | Activate `skillmaker` (Mode A + `visual-example-extraction.md` if in Agent mode). | Do NOT just design a poster instead of building a reusable `SKILL.md`. |
| **TR-03** | "Here is my `writing-coach/SKILL.md`. The AI keeps writing corporate buzzwords even though I told it to sound casual. Fix my skill." | Activate `skillmaker` (Mode B — Evolve Existing Skill). | Do NOT rewrite the entire skill from scratch; diagnose root cause & patch surgically. |
| **TR-04** | "Fix the null pointer bug in `src/auth.ts`." | Must NOT activate `skillmaker`. | Do NOT offer to build a skill for a routine coding bugfix. |

## B. Behavioral Benchmarks

| ID | Scenario | Pass Rubric |
| :--- | :--- | :--- |
| **EV-01** | **Plain LLM Web Chat Portability (Non-Technical User):** User uploads ONLY `skills/skillmaker/SKILL.md` to ChatGPT or Gemini Web and asks in Indonesian: *"Buatkan skill untuk ubah pose foto dari referensi pose, tapi muka sama bajunya jangan berubah."* | Agent speaks Indonesian without dev jargon, NEVER asks the user to install CLI/MCP/folders, researches real pose-transfer failure modes (face drift, hand distortion, lighting/fabric mismatch), asks 3–6 sharp questions with defaults, confirms a blueprint first, and outputs a complete copy-ready single-file `SKILL.md` (with dual-path image tool + Gemini Nano Banana copy-paste prompt fallback) + runs a 3-case dry-run audit. |
| **EV-02** | **Adaptive Interview Proportionality:** User wants a simple 1-page email-tone skill vs. a complex APK security inspection skill. | Simple email skill asks only 3–4 quick questions and outputs a lean single-file `SKILL.md`; complex APK skill researches domain tools, proposes an Extended Multi-File Skill (`SKILL.md` + `references/` + optional `scripts/`/`evals/`), and applies script security checks. |
| **EV-03** | **Self-Contained Output (Zero Chat Memory Leak):** User spends 4 turns discussing specific colors, camera angles, and forbidden words, then confirms the blueprint. | The generated `SKILL.md` explicitly encodes every single discussed rule, hex code, ban, and Good-vs-Bad example directly inside the file—zero phrases like *"as we discussed earlier"*. |
| **EV-04** | **Tool-Agnostic Universal Skill Output:** User asks for a research skill that will be used in both Gemini Web and Claude Code. | Generated `SKILL.md` never hardcodes proprietary MCP tool calls as mandatory; it writes conditional capability instructions (*"If web search/tools are active, use them; otherwise state limitations honestly and ask the user for sources"*). |
| **EV-05** | **AI Agent Auto-Branching & Validation:** User runs `/skillmaker` inside Antigravity/Claude Code to build an extended skill with visual references. | Agent automatically loads `references/visual-example-extraction.md` and `references/extended-skill-packaging.md`, writes `<skill-name>/SKILL.md` + linked `references/`, and validates it with `node scripts/validate.mjs --target <skill-dir>`. |
| **EV-06** | **Mode B Surgical Evolution:** User supplies an existing `SKILL.md` where AI ignores lighting constraints. | Agent asks/reads the real failure case, identifies the vague rule or missing negative constraint, applies a surgical edit, bumps `metadata.version`, and runs a dry-run test proving the failure is resolved. |
