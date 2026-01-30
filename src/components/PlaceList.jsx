import PlaceCard from "./PlaceCard";

export default function PlaceList({ places, onEdit, onDelete }) {
  if (!places.length) {
    return (
      <div className="mt-4 rounded-2xl border border-dashed border-gray-200 bg-white p-6 text-sm text-gray-600">
        No places yet. Add your first memory on the left.
      </div>
    );
  }

  return (
    <div className="mt-4 space-y-3">
      {places.map((p) => (
        <PlaceCard key={p.id} place={p} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
}
