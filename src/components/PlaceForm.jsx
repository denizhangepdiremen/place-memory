import { useEffect, useMemo, useState } from "react";
import { PLACE_CATEGORIES } from "../interfaces/place";

const emptyForm = {
  title: "",
  category: "Cafe",
  location: "",
  dateVisited: "",
  rating: 3,
  tagsText: "",
  notes: "",
};

export default function PlaceForm({ onAdd, onUpdate, editingPlace, onCancelEdit }) {
  const isEditing = useMemo(() => Boolean(editingPlace), [editingPlace]);

  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (editingPlace) {
      setForm({
        title: editingPlace.title || "",
        category: editingPlace.category || "Cafe",
        location: editingPlace.location || "",
        dateVisited: editingPlace.dateVisited || "",
        rating: Number(editingPlace.rating ?? 3),
        tagsText: Array.isArray(editingPlace.tags) ? editingPlace.tags.join(", ") : "",
        notes: editingPlace.notes || "",
      });
    } else {
      setForm(emptyForm);
    }
  }, [editingPlace]);

  function setField(name, value) {
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function parseTags(tagsText) {
    return tagsText
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean)
      .slice(0, 10);
  }

  function handleSubmit(e) {
    e.preventDefault();

    const title = form.title.trim();
    if (!title) return;

    const payload = {
      title,
      category: form.category,
      location: form.location.trim(),
      dateVisited: form.dateVisited,
      rating: Number(form.rating),
      tags: parseTags(form.tagsText),
      notes: form.notes.trim(),
    };

    if (isEditing) {
      onUpdate(editingPlace.id, payload);
    } else {
      onAdd(payload);
    }

    setForm(emptyForm);
  }

  return (
    <form onSubmit={handleSubmit} className="mt-4 space-y-4">
      <div className="grid gap-3 md:grid-cols-2">
        <div>
          <label className="text-sm font-medium">Title</label>
          <input
            value={form.title}
            onChange={(e) => setField("title", e.target.value)}
            placeholder="e.g., Pera Museum Cafe"
            className="mt-1 w-full rounded-xl border border-gray-200 bg-white px-3 py-2 outline-none focus:border-gray-400"
            required
          />
        </div>

        <div>
          <label className="text-sm font-medium">Category</label>
          <select
            value={form.category}
            onChange={(e) => setField("category", e.target.value)}
            className="mt-1 w-full rounded-xl border border-gray-200 bg-white px-3 py-2 outline-none focus:border-gray-400"
          >
            {PLACE_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-sm font-medium">Location</label>
          <input
            value={form.location}
            onChange={(e) => setField("location", e.target.value)}
            placeholder="e.g., Beyoğlu, Istanbul"
            className="mt-1 w-full rounded-xl border border-gray-200 bg-white px-3 py-2 outline-none focus:border-gray-400"
          />
        </div>

        <div>
          <label className="text-sm font-medium">Date Visited</label>
          <input
            type="date"
            value={form.dateVisited}
            onChange={(e) => setField("dateVisited", e.target.value)}
            className="mt-1 w-full rounded-xl border border-gray-200 bg-white px-3 py-2 outline-none focus:border-gray-400"
          />
        </div>

        <div>
          <label className="text-sm font-medium">Rating (1–5)</label>
          <input
            type="number"
            min="1"
            max="5"
            value={form.rating}
            onChange={(e) => setField("rating", e.target.value)}
            className="mt-1 w-full rounded-xl border border-gray-200 bg-white px-3 py-2 outline-none focus:border-gray-400"
          />
        </div>

        <div>
          <label className="text-sm font-medium">Tags (comma separated)</label>
          <input
            value={form.tagsText}
            onChange={(e) => setField("tagsText", e.target.value)}
            placeholder="e.g., quiet, cozy, great coffee"
            className="mt-1 w-full rounded-xl border border-gray-200 bg-white px-3 py-2 outline-none focus:border-gray-400"
          />
        </div>
      </div>

      <div>
        <label className="text-sm font-medium">Notes</label>
        <textarea
          value={form.notes}
          onChange={(e) => setField("notes", e.target.value)}
          placeholder="What makes this place special?"
          rows={4}
          className="mt-1 w-full rounded-xl border border-gray-200 bg-white px-3 py-2 outline-none focus:border-gray-400"
        />
      </div>

      <div className="flex items-center gap-2">
        <button
          type="submit"
          className="rounded-xl bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-black"
        >
          {isEditing ? "Update Place" : "Add Place"}
        </button>

        {isEditing && (
          <button
            type="button"
            onClick={() => {
              setForm(emptyForm);
              onCancelEdit();
            }}
            className="rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-medium hover:border-gray-300"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
