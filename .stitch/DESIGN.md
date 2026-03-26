# Design System Specification: Editorial Precision for E-Commerce

## 1. Overview & Creative North Star
**Creative North Star: "The Digital Curator"**

This design system moves beyond the utility of a standard dashboard into the realm of high-end editorial management. The goal is to make the NestJS backend feel less like a database and more like a luxury showroom. We achieve this through **Soft Minimalism**: a philosophy that replaces rigid structural lines with intentional white space, tonal layering, and sophisticated typography.

By leveraging **Asymmetric Breathing Room**, we break the "template" look. We don't align everything to a perfect, boring grid; we use staggered container heights and varying typographic weights to guide the eye, creating an interface that feels bespoke, premium, and calm.

---

## 2. Colors & Surface Philosophy
The palette is rooted in warmth and clarity, moving away from "tech-blue" into a human-centric, coral-tinted professional space.

### The "No-Line" Rule
**Explicit Instruction:** Designers are prohibited from using 1px solid borders to define sections. Layout boundaries must be created solely through:
1.  **Tonal Shifts:** Placing a `surface_container_low` (#f0f3ff) element against a `surface` (#f9f9ff) background.
2.  **Negative Space:** Using the Spacing Scale (specifically `8` or `10`) to create "gutters of light."

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers—like stacked sheets of fine vellum.
*   **Base:** `background` (#f9f9ff)
*   **Secondary Content:** `surface_container` (#e7eefe)
*   **Primary Interaction Cards:** `surface_container_lowest` (#ffffff)
*   **Floating Menus:** Glassmorphism (Surface color @ 80% opacity + 20px Backdrop Blur).

### The "Glass & Gradient" Rule
To avoid a flat, "Bootstrap" feel:
*   **CTAs:** Use a subtle linear gradient from `primary` (#a6392e) to `primary_container` (#f87666) at a 135° angle.
*   **Overlays:** Use `surface_container_lowest` with `backdrop-filter: blur(12px)` for modals and dropdowns to keep the user grounded in the dashboard context.

---

## 3. Typography
We use a dual-typeface system to balance authority with readability.

*   **Display & Headlines (Manrope):** Our "Editorial" voice. Used for high-level stats and page titles. The wider apertures and geometric builds of Manrope convey modern luxury.
*   **Interface & Body (Inter):** Our "Utility" voice. Highly legible at small scales for complex order data and SKU management.

| Role | Token | Font | Size | Weight |
| :--- | :--- | :--- | :--- | :--- |
| **Page Title** | `display-sm` | Manrope | 2.25rem | 700 |
| **Section Head** | `headline-sm` | Manrope | 1.5rem | 600 |
| **Data Label** | `label-md` | Inter | 0.75rem | 500 (Uppercase, 0.05em tracking) |
| **Main Body** | `body-md` | Inter | 0.875rem | 400 |

---

## 4. Elevation & Depth
In this system, depth is a tool for focus, not just decoration.

### Tonal Layering
Instead of traditional drop shadows, use **Stacking**. Place a `surface_container_lowest` (White) card on a `surface_container_low` background. The contrast is enough to define the edge without visual "noise."

### Ambient Shadows
When an element must float (e.g., a "New Product" modal):
*   **Shadow:** `0px 12px 32px rgba(21, 28, 39, 0.04)`
*   **Color Tinting:** Never use pure black (#000) for shadows. Always use a desaturated version of `on_surface` (#151c27) at extremely low opacities to mimic natural ambient light.

### The "Ghost Border" Fallback
If an edge *must* be defined for accessibility, use the `outline_variant` (#dec0bb) at **15% opacity**. This creates a "whisper" of a line that disappears into the background from a distance.

---

## 5. Components

### Buttons
*   **Primary:** Gradient (`primary` to `primary_container`), `xl` (1.5rem) corner radius. Hover state: slight scale up (1.02x) + increased shadow spread.
*   **Secondary:** `surface_container_high` background with `on_surface` text. No border.

### Input Fields
*   **Style:** `surface_container_low` background, no border.
*   **Active State:** Transitions to `surface_container_lowest` with a 1px "Ghost Border" of `primary`.
*   **Micro-interaction:** The label should shift from `body-md` to `label-sm` and gain a `primary` color tint on focus.

### Cards & Data Tables
*   **Rule:** Forbid the use of divider lines.
*   **Alternative:** Use alternating row fills (`surface` vs `surface_container_low`) or simply 24px (`6` on the scale) of vertical whitespace.
*   **Radius:** Always use `lg` (1rem/16px) for cards to maintain the "Soft Minimalism" feel.

### Additional Signature Component: The "Status Orb"
Instead of a standard "Active" badge, use a small 8px blurred glow of `tertiary` (#006b54) next to the text. It feels alive and high-end, reflecting the real-time nature of the NestJS backend.

---

## 6. Do's and Don'ts

### Do
*   **Do** use `24` (6rem) padding for main layout containers to give the content "room to breathe."
*   **Do** use `tertiary` (#006b54) for "Success" or "In Stock" states to maintain a sophisticated color balance.
*   **Do** apply `transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1)` to all interactive elements for a buttery feel.

### Don'ts
*   **Don't** use 100% black (#000000) for text. Always use `on_surface` (#151c27) for better visual ergonomics.
*   **Don't** use sharp corners. Every interactive element must use at least the `DEFAULT` (0.5rem) roundedness scale.
*   **Don't** use heavy, opaque borders. They clutter the UI and break the "Digital Curator" aesthetic.
