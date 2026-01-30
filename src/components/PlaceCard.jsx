export default function PlaceCard({ place, onEdit, onDelete }) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold">{place.title}</h3>
          <p className="mt-1 text-sm text-gray-600">
            {place.category}
            {place.location ? ` • ${place.location}` : ""}
            {place.dateVisited ? ` • ${place.dateVisited}` : ""}
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => onEdit(place)}
            className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs font-medium hover:border-gray-300"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(place.id)}
            className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-red-700"
          >
            Delete
          </button>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
        <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-700">
          Rating: {place.rating}/5
        </span>

        {Array.isArray(place.tags) &&
          place.tags.map((t) => (
            <span
              key={t}
              className="rounded-full border border-gray-200 bg-white px-2 py-0.5 text-xs text-gray-700"
            >
              #{t}
            </span>
          ))}
      </div>

      {place.notes ? (
        <p className="mt-3 text-sm text-gray-700">{place.notes}</p>
      ) : null}
    </div>
  );
}
