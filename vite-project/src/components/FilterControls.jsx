export default function FilterControls({ filter, setFilter }) {
  const filters = ["All", "Watched", "Unwatched"];

  return (
    <div className="filters">
      {filters.map((f) => (
        <button
          key={f}
          className={filter === f ? "active" : ""}
          onClick={() => setFilter(f)}
        >
          {f}
        </button>
      ))}
    </div>
  );
}
