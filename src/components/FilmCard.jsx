function FilmCard({ film, estFavori, onFavori, onSupprimer }) {
  return (
    <div className="col-md-3 mb-4">
      <div className="card h-100 shadow-sm">
        <img src={film.image} className="card-img-top" alt={film.titre} />

        <div className="card-body">
          <h5 className="card-title">{film.titre}</h5>

          <p className="card-text">
            {film.realisateur}
            <br />
            {film.annee} - {film.genre}
            <br />⭐ {film.note}/10
          </p>

          <div className="d-flex justify-content-between gap-1">
            <button
              className={
                estFavori
                  ? "btn btn-outline-danger btn-sm"
                  : "btn btn-outline-secondary btn-sm"
              }
              onClick={() => onFavori(film.id)}
            >
              {estFavori ? "♥ Favori" : "♡ Favori"}
            </button>

            <button
              className="btn btn-danger btn-sm"
              onClick={() => onSupprimer(film.id)}
            >
              Supprimer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FilmCard;
