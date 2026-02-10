import { useState } from "react";
import Header from "./components/Header";
import AddMovieForm from "./components/AddMovieForm";
import FilterControls from "./components/FilterControls";
import MovieList from "./components/MovieList";
import Summary from "./components/Summary";

export default function App() {
  const [movies, setMovies] = useState([]);
  const [title, setTitle] = useState("");
  const [genre, setGenre] = useState("Action");
  const [filter, setFilter] = useState("All");

  function handleAddMovie(e) {
    e.preventDefault();
    if (title.trim() === "") return;

    setMovies([
      ...movies,
      {
        id: crypto.randomUUID(),
        title: title.trim(),
        genre,
        watched: false,
      },
    ]);

    setTitle("");
    setGenre("Action");
  }

  function toggleWatched(id) {
    setMovies(
      movies.map((m) =>
        m.id === id ? { ...m, watched: !m.watched } : m
      )
    );
  }

  function deleteMovie(id) {
    setMovies(movies.filter((m) => m.id !== id));
  }

  // Derived State
  const total = movies.length;
  const watched = movies.filter((m) => m.watched).length;
  const unwatched = total - watched;

  const filteredMovies = movies.filter((m) => {
    if (filter === "Watched") return m.watched;
    if (filter === "Unwatched") return !m.watched;
    return true;
  });

  return (
    <div className="container">
      <Header />

      <AddMovieForm
        title={title}
        genre={genre}
        setTitle={setTitle}
        setGenre={setGenre}
        onAdd={handleAddMovie}
      />

      <FilterControls filter={filter} setFilter={setFilter} />

      <Summary total={total} watched={watched} unwatched={unwatched} />

      <MovieList
        movies={filteredMovies}
        onToggle={toggleWatched}
        onDelete={deleteMovie}
        total={total}
        watched={watched}
      />
    </div>
  );
}
