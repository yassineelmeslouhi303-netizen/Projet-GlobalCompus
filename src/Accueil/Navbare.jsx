import { NavLink, Link } from 'react-router-dom';

const liens = [
  { to: '/', label: 'Accueil' },
  {to:'/assistant IA', label:'Assistant IA'},
  { to: '/etablissements', label: 'Établissements' },
  { to: '/pays', label: 'Pays' },
  { to: '/formations', label: 'Formations' },
  { to: '/bourses', label: 'Bourses' },
  { to: '/vie-campus', label: 'Vie sur le campus' },
  { to: '/comparateur', label: 'Comparateur' },
  { to: '/evenements', label: 'Événements' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark gc-navbar">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">
          Global<span className="text-gc-yellow">Campus</span>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#menuPrincipal"
          aria-controls="menuPrincipal"
          aria-expanded="false"
          aria-label="Afficher le menu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="menuPrincipal">
          <ul className="mb-2 mb-lg-0 ms-lg-3 navbar-nav me-auto">
            {liens.map((l) => (
              <li className="nav-item" key={l.to}>
                <NavLink
                  to={l.to}
                  end={l.to === '/'}
                  className={({ isActive }) =>
                    'nav-link small' + (isActive ? ' active' : '')
                  }
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <Link to="/connexion" className="btn btn-gc-yellow fw-semibold">
            Connexion
          </Link>
        </div>
      </div>
    </nav>
  );
}