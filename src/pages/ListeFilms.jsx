import { useState } from "react";
import FilmCard from "../components/FilmCard";

function ListeFilms({ films, favoris, onFavori, onSupprimer }) {
  const [recherche, setRecherche] = useState("");

  const filmsFiltres = films.filter((film) =>
    film.titre.toLowerCase().includes(recherche.toLowerCase()),
  );

  return (
    <div>
      <div className="d-flex justify-content-between mb-4">
        <h2>Liste des films</h2>
        <span>{films.length} film(s)</span>
      </div>

      <input
        type="text"
        className="form-control mb-4"
        placeholder="Rechercher un film par son titre..."
        value={recherche}
        onChange={(e) => setRecherche(e.target.value)}
      />

      <div className="row">
        {filmsFiltres.map((film) => (
          <FilmCard
            key={film.id}
            film={film}
            estFavori={favoris.includes(film.id)}
            onFavori={onFavori}
            onSupprimer={onSupprimer}
          />
        ))}
      </div>

      {filmsFiltres.length === 0 && (
        <p className="text-center text-muted">Aucun film trouvé.</p>
      )}
    </div>
  );
}

export default ListeFilms;
