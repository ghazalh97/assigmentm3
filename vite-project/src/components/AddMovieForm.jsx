const GENRES = ["Action", "Drama", "Comedy", "Sci-Fi", "Horror"];

export default function AddMovieForm({
  title,
  genre,
  setTitle,
  setGenre,
  onAdd,
}) {
  return (
    <form onSubmit={onAdd} className="card">
      <input
        type="text"
        placeholder="Movie title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <select value={genre} onChange={(e) => setGenre(e.target.value)}>
        {GENRES.map((g) => (
          <option key={g} value={g}>
            {g}
          </option>
        ))}
      </select>

      <button type="submit">Add Movie</button>
    </form>
  );
}
