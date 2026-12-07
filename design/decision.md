# Design Decision — Feed Me v1

## Chosen Design
We selected **Mockup 1 (Side-by-Side Kitchen Workspace)** over Mockup 2 (single-column linear flow) and Mockup 3 (pantry-chip-first grid). Putting ingredient entry and list management on the left alongside the recipe result card on the right lets users adjust ingredients and immediately see the meal area update without scrolling up and down on desktop.

## Evaluation Against Nielsen's Heuristics
1. **Visibility of system status:** The ingredient counter badge, inline status/error notices (for blank inputs, duplicates, or photo validation), and disabled **Find my meal** state when the list is empty clearly show current system state.
2. **Error prevention & user control and freedom:** Inline editing (`Edit`, `Save`, `Cancel`, `Escape`) and `Remove` controls let users fix typos or remove items easily, while photo upload validates file type/size (`<= 10 MB`) and transparently notes that manual ingredient entry is used in v1.
