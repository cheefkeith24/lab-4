# Feed Me — User Flow

## Primary Flow: Ingredients to Meal Suggestion
1. **Land on Feed Me (`/`)**: User sees the top bar, value proposition ("What can we make?"), ingredient input panel on the left, and meal result panel on the right.
2. **Add ingredients**:
   - Type an ingredient name and submit the form, **or**
   - Click a quick-add pantry chip (`Eggs`, `Spinach`, `Cheddar`, `Pasta`, `Tomatoes`, `Rice`, `Beans`, `Garlic`), **or**
   - Select/capture a photo (up to 10 MB image) to preview it and add visible items manually.
3. **Manage list**: User reviews the ingredient count and active list, edits an item inline (`Save` / `Cancel` / `Enter` / `Escape`), or removes an item.
4. **Generate meal**: User clicks **Find my meal** (enabled when at least one ingredient is in the list).
5. **Review & cook**: Result card shows meal title, estimated minutes, ingredient count summary, ingredients used, optional staples, and numbered steps—or a fallback **Flexible Pantry Rescue Bowl** when no recipe rule matches closely.

## Edge & Error States
- **Empty ingredient list**: Shows a clear prompt explaining to add at least one ingredient; **Find my meal** stays disabled.
- **Blank or duplicate ingredient**: Displays a status message without adding blank entries or duplicates.
- **Invalid/oversized/unreadable photo**: Shows a clear non-crashing message and lets the user continue adding ingredients manually.
- **Ingredient edited or removed after meal generation**: Clears the stale meal card (`setMeal(null)`) so the result matches the current list.
