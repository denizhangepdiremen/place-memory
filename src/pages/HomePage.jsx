import { useEffect, useMemo, useState } from "react";
import PlaceForm from "../components/PlaceForm";
import PlaceList from "../components/PlaceList";
import { loadPlaces, savePlaces } from "../utils/storage";

function generateId() {
  return crypto?.randomUUID?.() ?? String(Date.now());
}

export default function HomePage() {
  const [places, setPlaces] = useState([]);
  const [editingPlace, setEditingPlace] = useState(null);
  const [query, setQuery] = useState("");
  const [sortMode, setSortMode] = useState("newest");

  useEffect(() => {
    setPlaces(loadPlaces());
  }, []);

  useEffect(() => {
    savePlaces(places);
  }, [places]);

  function handleAdd(data) {
    const newPlace = {
      id: generateId(),
      createdAt: new Date().toISOString(),
      ...data,
    };
    setPlaces((prev) => [newPlace, ...prev]);
  }

  function handleUpdate(id, data) {
    setPlaces((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...data, updatedAt: new Date().toISOString() } : p))
    );
    setEditingPlace(null);
  }

  function handleDelete(id) {
    setPlaces((prev) => prev.filter((p) => p.id !== id));
    if (editingPlace?.id === id) setEditingPlace(null);
  }

  function handleAddDemo() {
  const demo = [
    {
      title: "Pera Museum Cafe",
      category: "Cafe",
      location: "Beyoğlu, Istanbul",
      dateVisited: "2026-01-12",
      rating: 5,
      tags: ["quiet", "cozy", "art"],
      notes: "Perfect spot after exhibitions. Calm atmosphere and great coffee.",
    },
    {
      title: "Atatürk Library",
      category: "Library",
      location: "Taksim, Istanbul",
      dateVisited: "2026-01-20",
      rating: 4,
      tags: ["focus", "study"],
      notes: "Good for deep work. Bring headphones.",
    },
  ];

  setPlaces((prev) => [
    ...demo.map((d) => ({ id: generateId(), createdAt: new Date().toISOString(), ...d })),
    ...prev,
  ]);
}


  const filteredPlaces = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return places;
    return places.filter((p) => {
      const hay = [
        p.title,
        p.category,
        p.location,
        ...(Array.isArray(p.tags) ? p.tags : []),
        p.notes,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }, [places, query]);

  const sortedPlaces = useMemo(() => {
  const arr = [...filteredPlaces]; // kopya alıyoruz (mutating yapmamak için)

  if (sortMode === "newest") {
    // createdAt yeni olan en üste
    arr.sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""));
  } else if (sortMode === "oldest") {
    // createdAt eski olan en üste
    arr.sort((a, b) => (a.createdAt || "").localeCompare(b.createdAt || ""));
  } else if (sortMode === "rating") {
    // rating büyük olan en üste
    arr.sort((a, b) => Number(b.rating || 0) - Number(a.rating || 0));
  }

  return arr;
}, [filteredPlaces, sortMode]);


  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <div className="mx-auto max-w-8xl p-6">
        <header className="mb-6">
          <h1 className="text-3xl font-semibold">Place Memory</h1>
          <p className="mt-1 text-gray-600">
            Save meaningful places with notes, tags, and ratings.
          </p>
        </header>

        <main className="grid gap-6 md:grid-cols-2">
          <section className="rounded-2xl bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-lg font-medium">
                {editingPlace ? "Edit Place" : "Add a Place"}
              </h2>
            </div>

            <PlaceForm
              onAdd={handleAdd}
              onUpdate={handleUpdate}
              editingPlace={editingPlace}
              onCancelEdit={() => setEditingPlace(null)}
            />
          </section>

          <section className="rounded-2xl bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-medium">Your Places</h2>

              <button
                onClick={handleAddDemo}
                type="button"
                className="rounded-lg border border-gray-200 bg-white px-2 py-1 text-xs font-medium hover:border-gray-300"
              >
                Add Demo
              </button>

              <button
                onClick={() => setPlaces([])}
                type="button"
                className="rounded-lg border border-gray-200 bg-white px-2 py-1 text-xs font-medium hover:border-gray-300"
              >
                Clear
              </button>
            </div>

            <span className="rounded-full bg-gray-100 px-2 py-1 text-xs text-gray-700">
              {filteredPlaces.length} items
            </span>
          </div>


            <div className="mt-3 flex items-center gap-2">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by title, tags, notes..."
                className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-gray-400"
              />

              <select
                value={sortMode}
                onChange={(e) => setSortMode(e.target.value)}
                className="rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-gray-400"
              >
                <option value="newest">Newest</option>
                <option value="oldest">Oldest</option>
                <option value="rating">Top rated</option>
              </select>
            </div>


            <PlaceList
              places={sortedPlaces}
              onEdit={(p) => setEditingPlace(p)}
              onDelete={handleDelete}
            />

          </section>
        </main>
      </div>
    </div>
  );
}
