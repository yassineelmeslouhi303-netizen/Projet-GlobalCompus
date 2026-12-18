import React from 'react';
import { etablissements, pays, servicesCampus } from './etablissements';
import './Campus.css';

function StatutService({ disponible }) {
  const statut = disponible === true ? 'oui' : disponible === false ? 'non' : 'incertain';
  const libelle = disponible === true ? 'Oui' : disponible === false ? 'Non' : 'À confirmer';
  return <span className={`gc-campus-status ${statut}`}>{libelle}</span>;
}

export default function Campus() {
  return (
    <div className="gc-campus-page">
      <section className="gc-campus-intro">
        <div className="container">
          <h1>Vie sur le campus</h1>
          <p>Infrastructures, services et activités.</p>
          <div className="gc-campus-overview">
            {servicesCampus.map((service) => (
              <div className="gc-campus-feature" key={service.id}>
                <span aria-hidden="true">{service.icone}</span>
                <strong>{service.nom}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="gc-campus-directory">
        <div className="container">
          <div className="gc-campus-heading">
            <div>
              <h2>Les services dans chaque établissement</h2>
              <p>Comparez les services proposés par les établissements.</p>
            </div>
            <span className="gc-campus-count">{etablissements.length} établissements</span>
          </div>
          <div className="gc-campus-grid">
            {etablissements.map((etablissement) => (
              <article className="gc-campus-card" key={etablissement.id}>
                <div className="gc-campus-card-top">
                  <img
                    className="gc-campus-flag"
                    src={pays.find((item) => item.nom === etablissement.pays)?.drapeau}
                    alt={`Drapeau ${etablissement.pays}`}
                  />
                  <span className="gc-campus-continent">{etablissement.continent}</span>
                </div>
                <h3>{etablissement.nom}</h3>
                <p className="gc-campus-place">{etablissement.ville}, {etablissement.pays}</p>
                <div className="gc-campus-services">
                  {servicesCampus.map((service) => (
                    <div className="gc-campus-row" key={service.id}>
                      <span><span aria-hidden="true">{service.icone}</span> {service.nom}</span>
                      <StatutService disponible={etablissement.services[service.id]} />
                    </div>
                  ))}
                </div>
                <a className="gc-campus-source" href={etablissement.services.source} target="_blank" rel="noreferrer">
                  Source officielle ↗
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

