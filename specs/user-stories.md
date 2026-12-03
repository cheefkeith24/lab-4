# Feed Me MVP — User Stories & Acceptance Criteria

Source: [`discovery/requirements.md`](../discovery/requirements.md)

## S1 — Capture or Enter Household Ingredients

**Requirement:** FR-1 (Ingredient Capture via Photo or Text)

**Story:** As a busy student or home cook, I want to add ingredients by taking or uploading a photo or by entering names manually, so I can quickly build a list of what I already have.

### Acceptance Criteria
- WHEN the user enters a recognized ingredient name, THE SYSTEM SHALL add that ingredient to the active ingredient list.
- WHEN the user provides a clear photo containing recognizable household ingredients, THE SYSTEM SHALL detect those ingredients and present them for confirmation before adding them to the active list.
- IF the ingredient text is blank or contains no recognizable ingredient name, THE SYSTEM SHALL show an inline validation message and leave the active ingredient list unchanged.
- IF photo capture or upload fails, THE SYSTEM SHALL show a retry or manual-entry alternative without discarding the current ingredient list.
- IF a photo is uploaded but no ingredients are detected, THE SYSTEM SHALL show a clear no-items-detected state and offer manual entry.

## S2 — Generate a Meal from the Current Ingredients

**Requirement:** FR-3 (Meal Generation from Available Ingredients)

**Story:** As a user deciding what to cook, I want Feed Me to generate a practical meal from my current ingredient list, so I can cook with food I already have.

### Acceptance Criteria
- WHEN the user selects “Get Meal” with at least one confirmed ingredient, THE SYSTEM SHALL generate a meal suggestion containing a title, ingredients used, any optional missing staples, and step-by-step instructions.
- WHEN a meal is generated, THE SYSTEM SHALL identify the current active ingredient list as the ingredients the suggestion was based on.
- IF the active ingredient list is empty, THE SYSTEM SHALL prevent meal generation and display a prompt to add at least one ingredient.
- IF the meal-generation request fails or times out, THE SYSTEM SHALL show a retry state and keep the active ingredient list available.
- IF no exact meal match is found, THE SYSTEM SHALL offer a fallback suggestion made from the closest available ingredients instead of displaying an error-only state.

## S3 — Review and Edit the Ingredient List

**Requirement:** FR-2 (Ingredient List Review & Editing)

**Story:** As a user preparing to cook, I want to review, add, edit, and remove ingredients, so I can ensure the meal is based on the correct household items.

### Acceptance Criteria
- WHEN the user opens the active ingredient list, THE SYSTEM SHALL display every confirmed ingredient with controls to edit or remove it.
- WHEN the user edits or removes an ingredient, THE SYSTEM SHALL update the active list and keep it available for meal generation.
- IF the user removes every ingredient, THE SYSTEM SHALL show an empty-list state and disable meal generation until at least one ingredient is present.
- IF the user submits a duplicate ingredient, THE SYSTEM SHALL avoid adding a duplicate and SHALL indicate that the item is already in the list.
- IF a confirmed ingredient is replaced with blank text or invalid input, THE SYSTEM SHALL retain the previous ingredient and show a validation message.

