# Design System Strategy: Editorial Empathy

## 1. Overview & Creative North Star
**Creative North Star: "The Digital Sanctuary"**

This design system is built to reject the cold, clinical "doctor’s office" aesthetic often found in health tech. Instead, we are creating a "Digital Sanctuary"—a space that feels like a well-curated journal or a cozy, sun-drenched bedroom. 

The system breaks away from rigid, "app-y" templates by utilizing **Intentional Asymmetry** and **Organic Overlaps**. Instead of perfectly centered grids, we use the spacing scale to create breathing room that feels human and unhurried. Imagery and containers should feel like they are gently floating or resting on one another, mimicking the tactile experience of a scrapbook. By prioritizing large, rounded forms and editorial typography scales, we transform "health tracking" into "self-discovery."

---

## 2. Colors & Surface Philosophy

The color palette is rooted in earth-toned warmth, designed to soothe rather than alert. We utilize the Material 3 tonal system to create depth without relying on traditional UI markers.

### The "No-Line" Rule
**Explicit Instruction:** Do not use 1px solid borders to section content. Boundaries must be defined solely through background color shifts. 
- A card should be defined by placing a `surface-container-lowest` (#ffffff) element onto a `surface-container` (#f3ede6) background. 
- Use the **Spacing Scale** (e.g., `spacing-8` or `spacing-12`) to create enough "white space" that the eye naturally perceives a new section without the need for a line.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers. 
- **Base Layer:** `surface` (#fef8f3).
- **Secondary Content Areas:** `surface-container-low` (#f9f3ed).
- **Primary Interactive Cards:** `surface-container-lowest` (#ffffff).
- **Deep Content/Modals:** `surface-dim` (#e0d9d1).

### The "Glass & Gradient" Rule
To add a premium "soul" to the app:
- **Hero CTAs:** Use a subtle linear gradient from `primary` (#8c4e3b) to `primary-container` (#fead95).
- **Floating Elements:** For top navigation bars or floating action buttons, use "Glassmorphism." Apply a semi-transparent `surface-bright` with a 20px backdrop blur to allow the warm background tones to bleed through.

---

## 3. Typography: The Editorial Voice

We pair **Plus Jakarta Sans** (Display/Headlines) with **Lexend** (Body/Labels) to balance high-end editorial flair with maximum legibility.

*   **The Hero (Display-LG/MD):** Used for big, empowering affirmations or screen titles. The `plusJakartaSans` font brings a modern, confident energy.
*   **The Narrative (Body-LG/MD):** All educational content and health advice must use `lexend`. Its hyper-legibility is crucial for the 10-17 age demographic, ensuring information is accessible and non-intimidating.
*   **The Guide (Label-MD/SM):** Used for metadata and overlines. Always set these in `on-surface-variant` (#625e59) to keep them secondary to the main message.

**Typography as Brand:** Use `headline-lg` for section headers, but apply a slight "negative letter-spacing" (-0.02em) to give it a custom, high-fashion editorial feel.

---

## 4. Elevation & Depth: Tonal Layering

We avoid "shadow-heavy" designs which can feel heavy and cluttered. We use the **Layering Principle**.

*   **Ambient Shadows:** For elements that *must* float (like an "Add Log" button), use an extra-diffused shadow. 
    *   *Shadow Color:* `primary-dim` at 6% opacity.
    *   *Blur:* 24px - 32px.
    *   *Offset:* Y = 8px.
*   **The "Ghost Border" Fallback:** If a component (like a search input) requires a container on a matching background, use the `outline-variant` (#b7b1aa) at **15% opacity**. Never use a 100% opaque border.
*   **Organic Rounding:** Use the `rounded-xl` (3rem) for large containers and `rounded-full` for buttons. This removes "sharpness" and clinical tension from the interface.

---

## 5. Components

### Buttons
*   **Primary:** Filled with `primary` (#8c4e3b), text in `on-primary` (#fff7f5). Use `rounded-full` (9999px) and a minimum height of 56px to ensure a large tap target.
*   **Secondary:** `secondary-container` (#efdbff) with `on-secondary-container` (#5e4875) text. No border.
*   **Tertiary:** Ghost style. No background, just `primary` text.

### Inputs & Fields
*   **Style:** Use `surface-container-high` (#eee7e0) as the fill. 
*   **Focus State:** Transition the background to `surface-container-lowest` and add a `ghost border` (2px `primary` at 20% opacity).
*   **Error State:** Use `error` (#ac3434) for text, but never a red background. Keep the background soft.

### Cards & Progress Trackers
*   **Rule:** Forbid divider lines. Use `spacing-4` (1.4rem) of vertical space between list items.
*   **Mood Trackers:** Use organic, blob-like shapes (`rounded-xl`) rather than perfect circles to feel "imperfectly human."

### Signature Component: "The Reflection Card"
A custom component for daily check-ins. A large, `surface-container-lowest` card with a `tertiary-fixed` (#daf9d6) soft glow (gradient) in the corner, housing a `headline-sm` prompt.

---

## 6. Do's and Don'ts

### Do:
*   **Use Asymmetry:** Place a "Daily Tip" card slightly off-center or overlapping a header image to create a scrapbook feel.
*   **Prioritize Tap Targets:** Every interactive element must be at least 44x44px.
*   **Vary the Surface:** Use `surface-container-low` for the page background and `surface-container-lowest` for the interactive cards to create "natural lift."

### Don't:
*   **No Pure White/Black:** Never use #000 or #FFF. Use `on-surface` (#35322d) for text and `surface` (#fef8f3) for backgrounds to keep the "warmth."
*   **No Hard Red:** Even for "period tracking" or "errors," use the `muted terracotta` tones (`primary` or `error_container`) to avoid triggering or "alarmist" visuals.
*   **No Grids of Boxes:** Avoid the "Pinterest-style" rigid grid. Vary the heights of cards to create a rhythmic, editorial flow.

---

## 7. Imagery & Iconography
*   **Icons:** Use "broken-line" or hand-drawn style icons. Avoid thick, heavy, or overly geometric icon sets. Use `outline` (#7f7a74) for icon strokes.
*   **Photography:** Use soft-focus, natural lighting. Showcase diverse body types and skin tones in "real-life" settings (not studio-lit). Shapes masking these photos should be organic "blobs" rather than squares.