# Design System Specification: The Digital Boutique (Storefront)

## 1. Overview & Creative North Star
**Creative North Star: "The Digital Boutique"**

The storefront design moves beyond the utility of the admin dashboard into an **immersive, consumer-focused shopping experience**. The goal is a high-end editorial feel that makes every product look like a centerpiece. We use **Immersive Minimalism**: large, high-quality imagery combined with delicate typography and frictionless navigation.

---

## 2. Colors & Surface Philosophy
The palette is designed to be a "neutral canvas" that lets product photography shine, with a signature high-fashion accent.

### Palette
*   **Base Background:** `#FFFFFF` (Pure White) for a clean, air-filled look.
*   **Subtle Layering:** `#F9FAFB` (Surface) for category cards and secondary sections.
*   **Signature Accent:** `#F87666` (Coral). Used sparingly for "Add to Cart", Promotional Badges, and Active States.
*   **Utility Black:** `#111827` (Charcoal). Used for typography to ensure maximum readability and a premium feel.

### The "Shadow & Scale" Rule
Instead of borders, we use depth and scale:
1.  **Hover State:** Product cards should have a subtle 1.05x scale-up and an atmospheric ambient shadow.
2.  **Sectioning:** Use large whitespace (at least 80px) to separate collections, creating an "Editorial" layout.

---

## 3. Typography
We use a high-contrast pairing to balance fashion with function.

*   **Display & Headlines (Outfit):** A geometric, wide-aperture typeface that conveys modern luxury. Used for large headlines and category titles.
*   **Interface & Body (Inter):** Highly legible for product names, descriptions, and checkout flows.

---

## 4. Components

### Navigation (Global Header)
*   **Style:** Transparent to start, transitions to glassmorphism (White @ 90% + Blur) on scroll.
*   **Elements:** Left logo, Center menu (Shop, Collections, About), Right icons (Search, User, Cart with count badge).

### Product Cards
*   **Ratio:** 4:5 or 1:1 image ratio.
*   **Details:** Title (Semi-bold), Price (Regular, with Sale Price in Coral), Category (Light/Muted).
*   **Interaction:** Image swaps on hover (showing secondary angle) + "Quick Add" button appearing at the bottom.

### Buttons & Fields
*   **Cart Button:** Large #F87666 button with white text. Rounded `xl` (2rem).
*   **Input Fields:** Underline-style with floating labels for a sophisticated, boutique feel during checkout.

---

## 5. Interactions & Micro-animations
*   **Cart Drawer:** Smooth slide-out from the right with background dimming.
*   **Image Pan:** Slower, cinematic transition between product gallery images.
*   **Add-to-Cart Confirmation:** A subtle, celebratory micro-animation on the cart icon when an item is added.
