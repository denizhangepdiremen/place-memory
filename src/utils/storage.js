const STORAGE_KEY = "place_memory_items_v1";

export function loadPlaces() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function savePlaces(places) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(places));
}
