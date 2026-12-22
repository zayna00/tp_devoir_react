import FilmCard from "../components/FilmCard";

function Favoris({ films, favoris, onFavori, onSupprimer }) {
  return (
    <div>
      <h2 className="mb-4">Mes films favoris</h2>

      {films.length === 0 ? (
        <p className="text-muted">Aucun film favori pour le moment.</p>
      ) : (
        <div className="row">
          {films.map((film) => (
            <FilmCard
              key={film.id}
              film={film}
              estFavori={favoris.includes(film.id)}
              onFavori={onFavori}
              onSupprimer={onSupprimer}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Favoris;
