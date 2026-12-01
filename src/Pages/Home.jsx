import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import{pays as listpays}from '../DataPays';

const stats = [
  { valeur: '+1 200', label: 'établissements' },
  { valeur: '45', label: 'pays' },
  { valeur: '+3 000', label: 'formations' },
  { valeur: '+300', label: 'bourses' },
];

export default function Home() {
  const navigate = useNavigate();
  const [pays, setPays] = useState('');
  const [domaine, setDomaine] = useState('');
  const [nom, setNom] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams({ pays, domaine, nom });
    navigate(`/etablissements?${params.toString()}`);
  };

  return (
    <section className="text-white gc-hero">
      <div className="container py-5 ">
        <h1 className="fw-bold gc-title">
          Le monde universitaire <span className="text-gc-yellow">à portée de clic</span>
        </h1>
        <p className="mt-3 gc-subtitle">
          Découvrez, comparez et choisissez parmi les établissements d'enseignement
          supérieur du monde entier, depuis une seule plateforme.
        </p>

        <form className="p-3 mt-4 bg-white rounded-3 gc-search" onSubmit={handleSubmit}>
          <div className="row g-2 align-items-center">
            <div className="col-12 col-md-3">
              <select
                className="form-select"
                value={pays}
                onChange={(e) => setPays(e.target.value)}
              >
                <option value="">Tous les pays</option>
                {listpays.map((p) => (
                      <option key={p.id} value={p.nom}>
                        {p.nom}
                      </option>)
                  )
                }
              </select>
            </div>
            <div className="col-12 col-md-3">
              <select
                className="form-select"
                value={domaine}
                onChange={(e) => setDomaine(e.target.value)}
              >
                <option value="">Tous les domaines</option> 
                <option value="informatique">Informatique</option>
                <option value="ingenierie">Ingénierie</option>
                <option value="medecine">Médecine</option>
                <option value="gestion">Gestion</option>
              </select>
            </div>
            <div className="col-12 col-md-3">
              <input
                type="text"
                className="form-control"
                placeholder="Nom d'un établissement"
                value={nom}
                onChange={(e) => setNom(e.target.value)}
              />
            </div>
            <div className="col-12 col-md-3 d-grid">
              <button type="submit" className="btn btn-gc-yellow fw-semibold&">
                Rechercher
              </button>
            </div>
          </div>
        </form>

        <div className="d-flex flex-wrap gap-4 mt-4">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="text-gc-yellow fw-bold gc-stat-value">{s.valeur}</div>
              <div className="gc-stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}