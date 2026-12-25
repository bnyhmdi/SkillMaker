# Skill Profile & Visual/Example Preference Extraction *(Agent Reference for `skillmaker`)*

Read this file **only** when the user provides reference images, liked/disliked samples, text excerpts, mockups, or nuanced taste preferences so SkillMaker extracts verified, user-corrected rules before writing `SKILL.md`.

## 1. Mandatory Draft Skill Profile + Confidence Loop *(Before Writing `SKILL.md`)*
Never assume one single image or sample represents 100% of the user's taste. Whenever the user shares references (e.g., 3–5 liked designs + 2 disliked ones, 2–3 writing/novel excerpts, or pose-transfer photos):
1. **Separate Consistent Patterns From One-Offs:**
   - **`confidence: high`:** Pattern repeats across multiple liked samples OR was explicitly stated by the user.
   - **`confidence: medium`:** Seen clearly in 1–2 samples, plausible preference, needs quick confirmation.
   - **`confidence: low`:** Weak/incidental detail (could be coincidence in one sample)—flag explicitly for user decision.
2. **Present a Compact Draft Skill Profile First *(Works for Any Domain)*:**
   ```yaml
   skill_profile_draft:
     domain: "<design | photo-pose | novel-writing | coding | teaching | ...>"
     consistent_preferences:
       <axis_1>: { rule: "...", confidence: "high" }
       <axis_2>: { rule: "...", confidence: "medium" }
     explicit_avoid:
       - "<anti-pattern extracted from disliked samples or user bans>"
     open_questions_or_conflicts:
       - "<any contradiction between samples or low-confidence guess to confirm>"
   ```
3. **Mandatory User Correction Loop:** Ask the user to confirm, tweak, or cross out items in the Draft Skill Profile before translating it into operational rules inside `SKILL.md`.

## 2. Domain-Specific Extraction Axes
- **Visual / Design / Photo & Pose Transfer (6 Axes):**
  1. **Subject & Identity Locks:** What stays 100% invariant (face, skin tone, hair, outfit, proportions, logo) vs. what changes (pose, angle, lighting, backdrop).
  2. **Composition & Framing:** Shot type, subject placement, negative space, lens/perspective, aspect ratio.
  3. **Color & Lighting DNA:** Neutral ramp, saturation/contrast discipline, lighting direction/temperature.
  4. **Typography & Layout Rhythm *(UI/Graphic)*:** Font character, weight contrast, hierarchy, density, alignment.
  5. **Micro-Details & Texture:** Grain, shadows, borders, brushwork, material finish.
  6. **Hard Anti-Patterns:** Anatomical distortion, waxy AI skin, identity drift, neon/gradient slop, garbled text, watermarks.
- **Writing / Novel / Editorial / Teaching / Coding:**
  - Extract sentence rhythm, POV/voice, pacing/structure, worldbuilding/continuity constraints (for fiction), formatting bias, forbidden clichés, reasoning depth, and naming/testing conventions (for coding).
  - Encode every confirmed preference as an executable **Must Follow / Strictly Avoid** rule plus **1 concrete Good vs. Bad mini-example** inside `SKILL.md`.

## 3. Dual-Path Prompting for Image/Media Skills
For visual generation/editing skills (such as *change photo pose from reference*), instruct the generated skill to support **both**:
1. **Direct Tool Execution** when an active image tool exists, AND
2. **Copy-Paste Prompt Output** (structured prompt + preservation locks + negative constraints ready for Gemini Nano Banana, Midjourney, Flux, or ChatGPT Image) when running in text-only chat or when image quota runs out.
