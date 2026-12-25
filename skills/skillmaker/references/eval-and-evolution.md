# Skill Evaluation, Regression Testing, & Skill Improvement *(Agent Reference for `skillmaker`)*

Read this file **only** when running thorough skill evaluations, designing `evals/scenarios.md` for an extended skill, verifying cross-model portability, or improving an existing `SKILL.md`.

## 1. Five-Tier Honest Verification Statuses *(Never Overclaim)*
Never tell a user their new skill is "100% proven" after an in-chat simulation. Report exact evidence using these 5 honest statuses:
- **`STRUCTURE VALID`:** Frontmatter, folder-to-name match, reference/script links, and leak/safety scans passed (`validate.mjs`).
- **`DRY-RUN PASSED`:** Passed in-chat simulation across Happy Path, Edge Case, and Negative Trigger checks (no live session test yet).
- **`BEHAVIOR TESTED`:** Executed on real user tasks in the target AI environment (e.g., Web Chat or Agent) and observed producing accurate output.
- **`REGRESSION TESTED`:** After updating an existing skill, verified on both the newly fixed failure case AND prior working scenarios with zero regressions.
- **`NOT VERIFIED`:** No sufficient structural or behavioral test executed yet.

## 2. Five-Dimension Quality Audit Rubric
Score generated skills critically before handoff:
1. **Trigger Precision:** Does `description` state *when to use* AND *when to skip* clearly without false activations?
2. **Operational Clarity:** Could a brand-new AI session with **zero memory of this chat** execute the skill and hit a 9/10 output on Turn 1?
3. **Completeness vs. Context Leaness:** Are real domain edge cases covered without bloated filler?
4. **Capability Portability:** Does it degrade gracefully when web search, image tools, or filesystem access are unavailable?
5. **Safety & Epistemic Honesty:** Are confirmation gates, untrusted-content guards, and honest failure labels explicit?

## 3. Cross-Model & Extended Benchmark Suite
When building `evals/scenarios.md` for complex skills, include real-world tests covering:
- Positive & Negative triggers (`TR-*`).
- Real-world Happy Path + Missing/Ambiguous Input + Conflicting Preferences (`EV-*`).
- Malicious/Injected Reference test (proves untrusted text cannot hijack instructions).
- Offline / No-Tool Fallback test + Cross-Model portability notes (testing on at least 2 different LLM families when feasible).

## 4. Surgical Improvement & Regression Verification *(Automatic When User Shares an Existing Skill)*
When a user brings an existing `SKILL.md` that underperformed in real use:
1. **Capture 1 Real Failure Case:** What did the user ask, what did the AI output, and why did it miss?
2. **Diagnose Root Cause:** Classify whether the failure stems from *(a) vague rule*, *(b) missing negative constraint*, *(c) missing confirmation/profile gate*, *(d) internal rule conflict*, or *(e) missing Good/Bad example*.
3. **Patch Surgically & Regression-Check:** Fix only the root cause without breaking working sections, bump `metadata.version`, re-run the failing case PLUS 1 prior working scenario, and report honest status (`DRY-RUN PASSED` until tested live -> `REGRESSION TESTED`).
