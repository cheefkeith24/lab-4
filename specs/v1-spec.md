# Feed Me — v1 Specification

## Scope
A single-page Next.js (TypeScript + Tailwind CSS) application in `app/` for turning household ingredients into a practical meal suggestion.

## Functional Requirements
- **Manual & quick-add ingredient entry:** Users can add ingredients via text input or quick-add pantry chips (`Eggs`, `Spinach`, `Cheddar`, `Pasta`, `Tomatoes`, `Rice`, `Beans`, `Garlic`).
- **Photo preview & guidance:** Users can choose or capture an image (`image/*`, up to 10 MB) with preview and clear feedback when a file is invalid, oversized, or unreadable, or when manual ingredient entry is required.
- **List management:** Users can view ingredient count, edit ingredients inline, and remove ingredients.
- **Meal generation & fallback:** Clicking **Find my meal** (when list is non-empty) generates a matched meal (`Cheesy Spinach Omelet`, `Tomato Garlic Pasta`, or `Pantry Rice Bowl`) or falls back to `Flexible Pantry Rescue Bowl` with cooking time, ingredients used, optional staples, and step-by-step instructions.
