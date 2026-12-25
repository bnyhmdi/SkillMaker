# Skill Evaluation, Benchmarking, & Mode B Evolution *(Agent Reference for `skillmaker`)*

Read this file **only** when running thorough evaluations on a newly created skill, designing `evals/scenarios.md` for an extended skill, or upgrading/fixing an existing `SKILL.md` (Mode B).

## 1. Five-Dimension Quality Audit Rubric
Before declaring any generated skill ready, score it honestly against 5 dimensions:
1. **Trigger Precision:** Does `description` clearly state *when to use* AND *when to skip* so AI activates it accurately without false triggers?
2. **Operational Clarity:** Could a fresh AI session with **zero memory of this chat** execute the skill and get a 9/10 result on the first try?
3. **Completeness vs. Context Leaness:** Are all essential domain edge cases covered without bloated filler or redundant paragraphs?
4. **Portability & Honest Fallbacks:** Does it avoid hardcoded tool lock-in and handle missing tools/inputs cleanly (`NOT RUN` / `BLOCKED` / manual prompt fallback)?
5. **Safety & Anti-Hallucination:** Are verification checks, confirmation gates, and negative constraints explicit?

## 2. Lightweight Benchmark Suite *(For Extended Skills)*
When generating `evals/scenarios.md` for a complex skill, include at least **5 concrete tests**:
- `TR-01` (Positive Trigger) & `TR-02` (Negative Trigger — must NOT activate).
- `EV-01` (Standard Happy Path — checks full workflow & output format).
- `EV-02` (Missing Info / Edge Case — checks clarification gate & zero hallucination).
- `EV-03` (Offline / No-Tool Fallback — checks plain LLM web chat compatibility).

## 3. Mode B — Surgical Evolution of an Existing Skill
When a user brings an existing `SKILL.md` that underperformed in real use:
1. **Ask for 1 Real Failure Example:** What did the user ask, what did the AI output, and what was wrong?
2. **Pinpoint the Root Cause:** Classify whether the failure came from *(a) vague rule*, *(b) missing negative constraint*, *(c) missing pre-execution confirmation*, *(d) conflicting rules inside the same file*, or *(e) missing example*.
3. **Patch Surgically:** Fix the root cause cleanly without rewriting working rules or bloating the file, bump `metadata.version`, and re-run the failing scenario as a dry-run test to prove the fix works.
