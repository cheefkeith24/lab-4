"use client";

import { ChangeEvent, FormEvent, useState } from "react";

type Ingredient = { id: string; name: string };
type Meal = {
  title: string;
  used: string[];
  missing: string[];
  minutes: number;
  steps: string[];
  fallback: boolean;
};

const pantry = ["Eggs", "Spinach", "Cheddar", "Pasta", "Tomatoes", "Rice", "Beans", "Garlic"];

function makeMeal(items: Ingredient[]): Meal {
  const names = items.map((item) => item.name);
  const lower = names.map((name) => name.toLowerCase());
  const has = (word: string) => lower.some((name) => name.includes(word));

  if (has("egg") && (has("spinach") || has("cheddar") || has("cheese"))) {
    const used = names.filter((name) =>
      ["egg", "spinach", "cheddar", "cheese", "bread"].some((word) =>
        name.toLowerCase().includes(word),
      ),
    );
    return {
      title: "Cheesy Spinach Omelet",
      used,
      missing: ["Salt and pepper (if needed)"],
      minutes: 12,
      steps: [
        "Whisk the eggs with a pinch of salt and pepper.",
        "Warm a little oil or butter in a non-stick pan; cook the spinach until just wilted.",
        "Pour in the eggs. When nearly set, add the cheese, fold, and serve warm.",
      ],
      fallback: false,
    };
  }

  if (has("pasta") && (has("tomato") || has("garlic"))) {
    const used = names.filter((name) =>
      ["pasta", "tomato", "garlic", "cheese", "basil"].some((word) =>
        name.toLowerCase().includes(word),
      ),
    );
    return {
      title: "Tomato Garlic Pasta",
      used,
      missing: ["Salt (if needed)"],
      minutes: 20,
      steps: [
        "Boil the pasta in salted water until tender; reserve a mug of pasta water.",
        "Sauté chopped garlic in a little oil. Add tomatoes and simmer for 10 minutes.",
        "Toss in the drained pasta, loosen with pasta water, and finish with any cheese or herbs.",
      ],
      fallback: false,
    };
  }

  if (has("rice") && (has("bean") || has("chicken"))) {
    const used = names.filter((name) =>
      ["rice", "bean", "chicken", "garlic", "salsa"].some((word) =>
        name.toLowerCase().includes(word),
      ),
    );
    return {
      title: "Pantry Rice Bowl",
      used,
      missing: ["Oil and seasoning (if needed)"],
      minutes: 25,
      steps: [
        "Cook the rice according to its package directions.",
        "Warm the beans (or cook the chicken through) with garlic and any seasoning you have.",
        "Serve the topping over rice. Add salsa or another available sauce if you like.",
      ],
      fallback: false,
    };
  }

  return {
    title: "Flexible Pantry Rescue Bowl",
    used: names,
    missing: ["Oil or butter", "Salt and pepper"],
    minutes: 20,
    steps: [
      "Choose one filling ingredient and cook it according to its package directions.",
      "Chop the remaining ingredients into bite-sized pieces; cook anything that needs heating.",
      "Combine, season with available pantry staples, and taste before serving.",
    ],
    fallback: true,
  };
}

export default function Home() {
  const [ingredients, setIngredients] = useState<Ingredient[]>([]);
  const [draft, setDraft] = useState("");
  const [notice, setNotice] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editDraft, setEditDraft] = useState("");
  const [editError, setEditError] = useState("");
  const [meal, setMeal] = useState<Meal | null>(null);
  const [photo, setPhoto] = useState("");
  const [photoMessage, setPhotoMessage] = useState("");

  function addIngredient(value: string) {
    const name = value.trim();
    if (!name) {
      setNotice("Enter an ingredient name first.");
      return;
    }
    if (ingredients.some((item) => item.name.toLowerCase() === name.toLowerCase())) {
      setNotice(`${name} is already in your list.`);
      return;
    }
    setIngredients((current) => [...current, { id: crypto.randomUUID(), name }]);
    setDraft("");
    setNotice("");
    setMeal(null);
  }

  function submitIngredient(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    addIngredient(draft);
  }

  function handlePhoto(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    setPhoto("");
    setPhotoMessage("");
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setPhotoMessage("That file isn't an image. Choose a photo or add items manually.");
      event.target.value = "";
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setPhotoMessage("That photo is over 10 MB. Choose a smaller image or add items manually.");
      event.target.value = "";
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => setPhotoMessage("Could not read that photo. Try another or add items manually.");
    reader.onload = () => {
      if (typeof reader.result !== "string") {
        setPhotoMessage("Could not read that photo. Try another or add items manually.");
        return;
      }
      const image = new Image();
      image.onload = () => {
        setPhoto(reader.result as string);
        setPhotoMessage(
          "Photo loaded. Automatic ingredient recognition isn't connected in this v1, so add the items you see below.",
        );
      };
      image.onerror = () =>
        setPhotoMessage("Could not read that photo. Try another or add items manually.");
      image.src = reader.result;
    };
    reader.readAsDataURL(file);
  }

  function saveEdit(id: string) {
    const name = editDraft.trim();
    if (!name) {
      setEditError("Enter an ingredient name; your existing item is unchanged.");
      return;
    }
    if (
      ingredients.some(
        (item) => item.id !== id && item.name.toLowerCase() === name.toLowerCase(),
      )
    ) {
      setEditError("That ingredient is already in your list.");
      return;
    }
    setIngredients((current) =>
      current.map((item) => (item.id === id ? { ...item, name } : item)),
    );
    setEditingId(null);
    setEditError("");
    setMeal(null);
  }

  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="Feed Me home">
          <span className="brand-mark" aria-hidden="true">✳</span> Feed Me
        </a>
        <span className="top-note">Good food, from what you have.</span>
      </header>

      <section className="intro">
        <p className="eyebrow">YOUR KITCHEN, YOUR NEXT MEAL</p>
        <h1>What can we make?</h1>
        <p>Add what you have on hand. We’ll find a simple idea to get you started.</p>
      </section>

      <section className="workspace">
        <div className="input-card">
          <div className="section-heading">
            <span className="step-number">01</span>
            <div><h2>Start with what you have</h2><p>Snap a photo or add ingredients below.</p></div>
          </div>

          <label className="photo-drop">
            <span className="photo-icon" aria-hidden="true">＋</span>
            <span><strong>Choose or take a photo</strong><small>JPG, PNG, or another image up to 10 MB</small></span>
            <input type="file" accept="image/*" capture="environment" onChange={handlePhoto} />
          </label>
          {photoMessage && <p className="status-message" role="status">{photoMessage}</p>}
          {photo && <img className="photo-preview" src={photo} alt="Selected pantry or fridge photo" />}

          <div className="divider"><span>OR ADD THEM YOURSELF</span></div>

          <form className="add-form" onSubmit={submitIngredient}>
            <label className="sr-only" htmlFor="ingredient">Ingredient name</label>
            <input
              id="ingredient"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="e.g. spinach, cheddar..."
              autoComplete="off"
            />
            <button className="button button-dark" type="submit">Add ingredient</button>
          </form>
          {notice && <p className="status-message" role="status">{notice}</p>}

          <div className="quick-add">
            <p className="mini-label">QUICK ADD</p>
            <div className="pantry-chips">
              {pantry.map((name) => (
                <button className="pantry-chip" type="button" key={name} onClick={() => addIngredient(name)}>
                  <span aria-hidden="true">+</span> {name}
                </button>
              ))}
            </div>
          </div>

          <div className="list-heading">
            <h3>Your ingredients</h3><span className="count">{ingredients.length}</span>
          </div>

          {ingredients.length === 0 ? (
            <p className="empty-state">Your list is empty. Add at least one ingredient to get a meal idea.</p>
          ) : (
            <ul className="ingredient-list">
              {ingredients.map((item) => (
                <li className="ingredient-item" key={item.id}>
                  {editingId === item.id ? (
                    <div className="edit-wrap">
                      <input
                        aria-label={`Edit ${item.name}`}
                        value={editDraft}
                        onChange={(event) => setEditDraft(event.target.value)}
                        onKeyDown={(event) => {
                          if (event.key === "Enter") saveEdit(item.id);
                          if (event.key === "Escape") setEditingId(null);
                        }}
                        autoFocus
                      />
                      <button type="button" className="text-button" onClick={() => saveEdit(item.id)}>Save</button>
                      <button type="button" className="text-button muted" onClick={() => setEditingId(null)}>Cancel</button>
                      {editError && <span className="edit-error" role="status">{editError}</span>}
                    </div>
                  ) : (
                    <>
                      <span className="ingredient-name"><span className="ingredient-dot" />{item.name}</span>
                      <span className="item-actions">
                        <button
                          className="text-button muted"
                          type="button"
                          onClick={() => { setEditingId(item.id); setEditDraft(item.name); setEditError(""); }}
                        >Edit</button>
                        <button
                          className="text-button remove"
                          type="button"
                          aria-label={`Remove ${item.name}`}
                          onClick={() => {
                            setIngredients((current) => current.filter((entry) => entry.id !== item.id));
                            setMeal(null);
                          }}
                        >Remove</button>
                      </span>
                    </>
                  )}
                </li>
              ))}
            </ul>
          )}

          <button
            className="button button-primary generate-button"
            type="button"
            disabled={ingredients.length === 0}
            onClick={() => setMeal(makeMeal(ingredients))}
          >
            Find my meal <span aria-hidden="true">→</span>
          </button>
        </div>

        <aside className="result-card" aria-live="polite">
          {meal ? (
            <>
              <div className="result-topline"><span className="result-icon">✳</span><span>{meal.fallback ? "PANTRY RESCUE" : "MADE FOR YOUR KITCHEN"}</span></div>
              <h2>{meal.title}</h2>
              <p className="meal-meta">{meal.minutes} min <span>·</span> Uses {meal.used.length} of {ingredients.length} ingredients</p>
              {meal.fallback && <p className="fallback-note">No close recipe match yet—here’s a flexible idea using what you have.</p>}
              <div className="meal-section">
                <h3>Using</h3>
                <p>{meal.used.length ? meal.used.join(", ") : "Your available ingredients"}</p>
              </div>
              {meal.missing.length > 0 && <div className="missing-note"><strong>Optional pantry staples:</strong> {meal.missing.join(", ")}</div>}
              <div className="meal-section">
                <h3>Let’s cook</h3>
                <ol className="steps-list">
                  {meal.steps.map((step, index) => <li key={step}><span>{index + 1}</span>{step}</li>)}
                </ol>
              </div>
              <p className="recipe-disclaimer">A flexible starting point—check that ingredients are safe and fully cooked before serving.</p>
            </>
          ) : (
            <div className="result-empty">
              <div className="plate-art" aria-hidden="true"><span>✳</span></div>
              <p className="eyebrow">A LITTLE INSPIRATION</p>
              <h2>Your next meal starts here.</h2>
              <p>Add an ingredient, then tap <strong>Find my meal</strong>. We’ll suggest a quick recipe or a pantry rescue idea.</p>
              <div className="hint-row"><span>01</span> Add ingredients <span className="hint-arrow">→</span> Get cooking</div>
            </div>
          )}
        </aside>
      </section>

      <footer>Feed Me <span>·</span> Make something good with what you have.</footer>
    </main>
  );
}
