import MovieItem from "./MovieItem";

export default function MovieList({
  movies,
  onToggle,
  onDelete,
  total,
  watched,
}) {
  if (movies.length === 0) {
    return <p className="empty">No movies found. Add one!</p>;
  }

  return (
    <>
      {watched === total && total > 0 && (
        <p className="success">🎉 You watched everything!</p>
      )}

      <ul className="list">
        {movies.map((movie) => (
          <MovieItem
            key={movie.id}
            movie={movie}
            onToggle={onToggle}
            onDelete={onDelete}
          />
        ))}
      </ul>
    </>
  );
}
