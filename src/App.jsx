import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import filmsDepart from "./data/Film";
import Navbar from "./components/Navbars";
import Accueil from "./pages/Accueil";
import ListeFilms from "./pages/ListeFilms";
import AjouterFilm from "./pages/AjouterFilms";
import Favoris from "./pages/Favoris";

function App() {
  const [films, setFilms] = useState(filmsDepart);
  const [favoris, setFavoris] = useState([]);

  function ajouterFilm(nouveauFilm) {
    setFilms([...films, nouveauFilm]);
  }

  function supprimerFilm(id) {
    const index = films.findIndex((film) => film.id === id);

    if (index === -1) return;

    const nouvelleListe = [...films.slice(0, index), ...films.slice(index + 1)];

    setFilms(nouvelleListe);
    setFavoris(favoris.filter((favoriId) => favoriId !== id));
  }

  function changerFavori(id) {
    if (favoris.includes(id)) {
      setFavoris(favoris.filter((favoriId) => favoriId !== id));
    } else {
      setFavoris([...favoris, id]);
    }
  }

  const filmsFavoris = films.filter((film) => favoris.includes(film.id));

  return (
    <>
      <Navbar nombreFavoris={filmsFavoris.length} />

      <main className="container py-4">
        <Routes>
          <Route path="/" element={<Accueil nombreFilms={films.length} />} />

          <Route
            path="/films"
            element={
              <ListeFilms
                films={films}
                favoris={favoris}
                onFavori={changerFavori}
                onSupprimer={supprimerFilm}
              />
            }
          />

          <Route
            path="/ajouter"
            element={<AjouterFilm onAjouter={ajouterFilm} films={films} />}
          />

          <Route
            path="/favoris"
            element={
              <Favoris
                films={filmsFavoris}
                favoris={favoris}
                onFavori={changerFavori}
                onSupprimer={supprimerFilm}
              />
            }
          />
        </Routes>
      </main>

      <footer className="text-center text-muted border-top py-3">
        CINÉ+ | Exercice de pratique React JS
      </footer>
    </>
  );
}

export default App;
