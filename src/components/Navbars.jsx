import { NavLink } from "react-router-dom";

function Navbar({ nombreFavoris }) {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <NavLink className="navbar-brand fw-bold text-warning" to="/">
          CINÉ+
        </NavLink>

        <div className="d-flex gap-3">
          <NavLink className="nav-link text-light" to="/">
            Accueil
          </NavLink>

          <NavLink className="nav-link text-light" to="/films">
            Films
          </NavLink>

          <NavLink className="nav-link text-light" to="/ajouter">
            Ajouter
          </NavLink>

          <NavLink className="nav-link text-light" to="/favoris">
            Favoris
            <span className="badge bg-warning text-dark ms-1">
              {nombreFavoris}
            </span>
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
