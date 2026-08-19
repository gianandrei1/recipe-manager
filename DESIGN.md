---
name: RecipeBox Core
colors:
  surface: '#f8f9ff'
  surface-dim: '#cbdbf5'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4ff'
  surface-container: '#e5eeff'
  surface-container-high: '#dce9ff'
  surface-container-highest: '#d3e4fe'
  on-surface: '#0b1c30'
  on-surface-variant: '#534434'
  inverse-surface: '#213145'
  inverse-on-surface: '#eaf1ff'
  outline: '#867461'
  outline-variant: '#d8c3ad'
  surface-tint: '#855300'
  primary: '#855300'
  on-primary: '#ffffff'
  primary-container: '#f59e0b'
  on-primary-container: '#613b00'
  inverse-primary: '#ffb95f'
  secondary: '#565e74'
  on-secondary: '#ffffff'
  secondary-container: '#dae2fd'
  on-secondary-container: '#5c647a'
  tertiary: '#00658b'
  on-tertiary: '#ffffff'
  tertiary-container: '#1abdff'
  on-tertiary-container: '#004966'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffddb8'
  primary-fixed-dim: '#ffb95f'
  on-primary-fixed: '#2a1700'
  on-primary-fixed-variant: '#653e00'
  secondary-fixed: '#dae2fd'
  secondary-fixed-dim: '#bec6e0'
  on-secondary-fixed: '#131b2e'
  on-secondary-fixed-variant: '#3f465c'
  tertiary-fixed: '#c5e7ff'
  tertiary-fixed-dim: '#7fd0ff'
  on-tertiary-fixed: '#001e2d'
  on-tertiary-fixed-variant: '#004c6a'
  background: '#f8f9ff'
  on-background: '#0b1c30'
  surface-variant: '#d3e4fe'
typography:
  h1:
    fontFamily: Geist
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  h2:
    fontFamily: Geist
    fontSize: 30px
    fontWeight: '600'
    lineHeight: 36px
    letterSpacing: -0.01em
  h3:
    fontFamily: Geist
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  h1-mobile:
    fontFamily: Geist
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 32px
  body-base:
    fontFamily: Geist
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-caps:
    fontFamily: Geist
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 4px
  container-max: 1200px
  gutter: 24px
  margin-mobile: 16px
  padding-card: 24px
---

## Brand & Style

The design system is rooted in the "Premium SaaS" aesthetic—functional, high-utility, and sophisticated. It merges the rigorous utility of developer tools like Linear with the warm, sensory world of culinary arts. 

The visual direction follows a **Minimalist Modern** approach, heavily influenced by shadcn/ui. It prioritizes clarity, generous whitespace, and a strict adherence to a grid-based layout. The interface should feel like a clean kitchen counter: organized, high-quality, and ready for work. 

**Key Principles:**
- **Precision:** Thin 1px borders and systematic spacing.
- **Warmth:** Strategic use of food-oriented accents against a sterile, professional background.
- **Focus:** Reduction of visual noise to let high-quality food photography and recipe instructions stand out.

## Colors

The palette is built on a foundation of **Zinc/Slate neutrals** to provide a professional, calm environment. The primary accent is **Amber (#f59e0b)**, used exclusively for calls to action, active states, and critical highlights to evoke the warmth of a flame or honey.

### Light Mode
- **Background:** Pure white (#ffffff) for surfaces, slightly off-white (#f8fafc) for app backgrounds.
- **Foreground:** Deep slate (#0f172a) for primary text.
- **Muted:** Slate-500 (#64748b) for secondary text and metadata.
- **Border:** Slate-200 (#e2e8f0) for consistent, thin separation.

### Dark Mode
- **Background:** Deep Navy-Black (#020617).
- **Foreground:** Slate-50 (#f8fafc).
- **Muted:** Slate-400 (#94a3b8).
- **Border:** Slate-800 (#1e293b).

## Typography

This design system utilizes **Geist** for its technical precision and readability. The hierarchy is steep, with large, bold headings to contrast against high-density recipe data.

- **Headings:** Use tighter letter-spacing for large displays to maintain a "locked-in" premium feel.
- **Body:** Standardized at 16px for readability during cooking.
- **Monospace (Optional):** Use for measurements or nutritional data to align with the "SaaS" utility vibe.
- **Contrast:** Ensure a clear distinction between the primary text (Slate-950) and secondary text (Slate-500).

## Layout & Spacing

The layout utilizes a **12-column fluid grid** for desktop and a **single-column stack** for mobile. 

- **The 8px Rule:** All spacing (margins, padding, gaps) must be multiples of 4px, with 8px and 16px being the most common increments.
- **Sectioning:** Large vertical gaps (64px+) should be used to separate distinct stages of a recipe (Ingredients vs. Instructions).
- **Safe Areas:** Implement generous inner padding in sheets and dialogs to maintain the "Minimalist" feel.

## Elevation & Depth

In line with the shadcn/ui inspiration, depth is achieved through **Tonal Layers** and **Low-Contrast Outlines** rather than heavy shadows.

- **Borders:** All interactive elements and containers use a 1px solid border (`border-input` or `border-border`).
- **Shadows:** Use only two levels. 
  - *Small:* `0 1px 2px 0 rgb(0 0 0 / 0.05)` for cards and buttons.
  - *Large:* `0 10px 15px -3px rgb(0 0 0 / 0.1)` for Dialogs and Popovers.
- **Backdrop:** Use a heavy blur (8px) for sheet and dialog overlays to keep focus on the active task.

## Shapes

The design system uses a consistent **0.5rem (8px)** base radius for all standard components (Buttons, Inputs, Cards). 

- **Large Components:** Sheets and large Dialogs use `rounded-xl` (1.5rem) on top corners when appearing on mobile to feel more organic.
- **Badges:** Use a pill-shape (full rounding) to differentiate from interactive buttons.

## Components

### Buttons
- **Primary:** Background Amber-500, Text White. No gradient.
- **Secondary:** Background Slate-100, Text Slate-900. In dark mode, Background Slate-800.
- **Ghost:** No background, Slate-500 text, becomes Slate-900 on hover with a subtle background tint.

### Cards
- **Recipe Card:** 1px border, 8px radius. Image at top with a 16:9 aspect ratio. Text content has 24px padding. No shadow by default; subtle shadow on hover.

### Badges
- Used for difficulty, prep time, or dietary tags. Use `body-sm` weight 600. Minimal padding: 2px top/bottom, 10px left/right.

### Input Fields
- Height 40px, 1px border (Slate-200), 8px radius. Focus state uses a 2px ring of Amber-500 with an offset.

### Dialog & Sheet
- **Dialog:** Centered, max-width 512px. Used for "Add New Recipe."
- **Sheet:** Slides from the right on desktop, from the bottom on mobile. Used for "Filter" menus or "Quick View" recipe details.