import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AjouterFilm({ onAjouter, films }) {
  const navigate = useNavigate();

  const valeursInitiales = {
    titre: "",
    realisateur: "",
    annee: "",
    genre: "",
    note: "",
    image: "",
  };

  const [formulaire, setFormulaire] = useState(valeursInitiales);

  function changerValeur(e) {
    setFormulaire({
      ...formulaire,
      [e.target.name]: e.target.value,
    });
  }

  function enregistrer(e) {
    e.preventDefault();

    const nouveauFilm = {
      id: Math.max(0, ...films.map((film) => film.id)) + 1,
      titre: formulaire.titre,
      realisateur: formulaire.realisateur,
      annee: Number(formulaire.annee),
      genre: formulaire.genre,
      note: Number(formulaire.note),
      image: `https://placehold.co/300x400?text=${encodeURIComponent(formulaire.titre)}`,
    };

    onAjouter(nouveauFilm);

    setFormulaire(valeursInitiales);

    navigate("/films");
  }

  return (
    <div className="row justify-content-center">
      <div className="col-lg-8">
        <h2 className="mb-4">Ajouter un film</h2>

        <form className="card card-body shadow-sm" onSubmit={enregistrer}>
          <div className="mb-3">
            <label className="form-label">Titre *</label>
            <input
              className="form-control"
              name="titre"
              value={formulaire.titre}
              onChange={changerValeur}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Réalisateur *</label>
            <input
              className="form-control"
              name="realisateur"
              value={formulaire.realisateur}
              onChange={changerValeur}
              required
            />
          </div>

          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label">Année *</label>
              <input
                type="number"
                className="form-control"
                name="annee"
                min="1888"
                max="2100"
                value={formulaire.annee}
                onChange={changerValeur}
                required
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Note sur 10 *</label>
              <input
                type="number"
                className="form-control"
                name="note"
                min="0"
                max="10"
                step="0.1"
                value={formulaire.note}
                onChange={changerValeur}
                required
              />
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label">Genre *</label>
            <select
              className="form-select"
              name="genre"
              value={formulaire.genre}
              onChange={changerValeur}
              required
            >
              <option value="">Choisir un genre</option>
              <option value="Action">Action</option>
              <option value="Romance">Romance</option>
              <option value="Science-fiction">Science-fiction</option>
              <option value="Comédie">Comédie</option>
              <option value="Drame">Drame</option>
              <option value="Horreur">Horreur</option>
              <option value="Animation">Animation</option>

            </select>
          </div>

          <div className="mb-3">
            <label className="form-label">URL de l'affiche(facultatif)</label>
            <input
              type="url"
              className="form-control"
              name="image"
              placeholder="https://..."
              value={formulaire.image}
              onChange={changerValeur}
            />
          </div>

          <button type="submit" className="btn btn-primary me-2">
            Enregistrer
          </button>

          <button
            type="reset"
            className="btn btn-secondary mt-2"
            onClick={() => setFormulaire(valeursInitiales)}
          >
            Réinitialiser
          </button>
        </form>
      </div>
    </div>
  );
}

export default AjouterFilm;
