export default function MovieItem({ movie, onToggle, onDelete }) {
  return (
    <li className="movie">
      <div>
        <strong>{movie.title}</strong>
        <span className="genre">{movie.genre}</span>
        <span className={movie.watched ? "watched" : "unwatched"}>
          {movie.watched ? "Watched" : "Unwatched"}
        </span>
      </div>

      <div className="actions">
        <button onClick={() => onToggle(movie.id)}>Toggle</button>
        <button onClick={() => onDelete(movie.id)} className="danger">
          Delete
        </button>
      </div>
    </li>
  );
}
