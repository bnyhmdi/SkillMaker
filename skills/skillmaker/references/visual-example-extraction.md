# Visual & Example Taste Extraction *(Agent Reference for `skillmaker`)*

Read this file **only** when the user supplies reference images, sample texts, design mockups, audio/video examples, or Good-vs-Bad artifacts so the generated skill accurately captures their personal taste or visual transformation rules.

## 1. Extracting Operational Rules From Visual References *(Photos, Designs, Pose Transfers)*
Never reduce a visual reference to vague words like *"aesthetic"*, *"clean"*, or *"cinematic"*. Deconstruct the user's examples across **6 observable axes**:
1. **Subject & Identity Locks *(Critical for Photo / Pose / Character Skills)*:** What must stay 100% invariant (facial features, skin tone, hair, outfit details, proportions, brand logo) vs. what is allowed to change (body pose, camera angle, background, lighting)?
2. **Composition & Framing:** Shot type (close-up, full-body, editorial flat-lay), subject placement, negative space ratio, perspective/lens feel, and aspect ratio.
3. **Color & Lighting DNA:** Dominant neutral/canvas tone, accent discipline, contrast ratio, lighting direction/temperature (soft studio, harsh directional, warm golden hour, dark matte).
4. **Typography & Structural Rhythm *(For Graphic/UI Skills)*:** Font personality, weight contrast, heading-to-body ratio, alignment bias, density level, and card/divider style.
5. **Micro-Details & Texture:** Grain, specular highlights, shadows, borders, brushwork, or material realism.
6. **Hard Anti-Patterns *(What Ruins the Result)*:** Specific flaws to forbid explicitly (e.g., anatomical hand distortion, waxy AI skin, identity drift, neon gradients, garbled text, watermarks, cluttered backgrounds).

## 2. Extracting Rules From Text / Workflow Examples *(Writing, Analysis, Teaching)*
When the user pastes 2–3 sample outputs they love (and optionally 1 they hate):
- Extract **sentence length cadence**, **opening hook style**, **formatting structure** (bullets vs. tables vs. prose), **tone/formality**, **banned clichés/words**, and **reasoning depth**.
- Encode every extracted pattern as an explicit **Do / Don't rule + 1 concrete Good vs. Bad mini-example** inside the generated `SKILL.md` so the skill remains 100% self-contained even without the original chat images/files.

## 3. Dual-Path Prompting for Image/Media Skills *(Universal Compatibility)*
When building a skill whose job involves generating or editing visual media (such as *"change photo pose from reference"*):
- Instruct the generated skill to support **both**:
  1. **Direct Tool Execution** (if the AI platform has native image editing/generation tools active), AND
  2. **Copy-Paste Prompt Output** (structured prompt + exact negative constraints + preservation locks ready for Gemini Nano Banana, Midjourney, Flux, or ChatGPT Image) when running in a text-only chat or when image quota is unavailable.
