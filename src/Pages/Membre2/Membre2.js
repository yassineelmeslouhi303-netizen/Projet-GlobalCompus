import "./Membre2.css";

const etablissements = [
  { id: 1, nom: "Université Mohammed V", ville: "Rabat", pays: "Maroc", statut: "Public", domaine: "Informatique", frais: "À consulter", image: "/images/um5.jpg" },
  { id: 2, nom: "Université Internationale de Rabat", ville: "Salé", pays: "Maroc", statut: "Privé", domaine: "Ingénierie", frais: "À consulter", image: "/images/uir.jpg"},
  { id: 3, nom: "University of Cape Town", ville: "Cape Town", pays: "Afrique du Sud", statut: "Public", domaine: "Sciences", frais: "À consulter", image: "/images/uct.jpg" },
  { id: 4, nom: "IIE MSA", ville: "Midrand", pays: "Afrique du Sud", statut: "Privé", domaine: "Gestion", frais: "À consulter", image: "/images/msa.jpg" } , 
  { id: 5, nom: "Université Cheikh Anta Diop", ville: "Dakar", pays: "Sénégal", statut: "Public", domaine: "Sciences", frais: "À consulter", image: "/images/ucad.jpg"},
  { id: 6, nom: "Université Amadou Hampâté Bâ", ville: "Dakar", pays: "Sénégal", statut: "Privé", domaine: "Gestion", frais: "À consulter", image: "/images/uahb.jpg"},
  { id: 7, nom: "Sorbonne Université", ville: "Paris", pays: "France", statut: "Public", domaine: "Sciences", frais: "À consulter", image: "/images/sorbonne.jpg" },
  { id: 8, nom: "Université Catholique de Lille", ville: "Lille", pays: "France", statut: "Privé", domaine: "Sciences humaines", frais: "À consulter", image: "/images/ucl.jpg" },
  { id: 9, nom: "Université de Genève", ville: "Genève", pays: "Suisse", statut: "Public", domaine: "Sciences", frais: "À consulter", image: "/images/ug.jpg" },
  { id: 10, nom: "École Hôtelière de Lausanne", ville: "Lausanne", pays: "Suisse", statut: "Privé", domaine: "Hôtellerie", frais: "À consulter", image: "/images/ehl.jpg" },
  { id: 11, nom: "TU Berlin", ville: "Berlin", pays: "Allemagne", statut: "Public", domaine: "Ingénierie", frais: "À consulter", image: "/images/tb.jpg"},
  { id: 12, nom: "Constructor University", ville: "Brême", pays: "Allemagne", statut: "Privé", domaine: "Sciences", frais: "À consulter", image: "/images/cu.jpg"},
  { id: 13, nom: "University of California, Berkeley", ville: "Berkeley", pays: "USA", statut: "Public", domaine: "Informatique", frais: "À consulter", image: "/images/uoc.jpg" },
  { id: 14, nom: "Harvard University", ville: "Cambridge", pays: "USA", statut: "Privé", domaine: "Sciences", frais: "À consulter", image: "/images/hu.jpg"},
  { id: 15, nom: "University of Toronto", ville: "Toronto", pays: "Canada", statut: "Public", domaine: "Informatique", frais: "À consulter", image: "/images/uot.jpg" },
  { id: 16, nom: "University Canada West", ville: "Vancouver", pays: "Canada", statut: "Privé", domaine: "Gestion", frais: "À consulter", image: "/images/ucw.jpg" },
  { id: 17, nom: "Universidad de Buenos Aires", ville: "Buenos Aires", pays: "Argentine", statut: "Public", domaine: "Sciences", frais: "À consulter", image: "/images/uba.jpg"},
  { id: 18, nom: "Universidad Austral", ville: "Buenos Aires", pays: "Argentine", statut: "Privé", domaine: "Gestion", frais: "À consulter", image: "/images/ua.jpg"},
  { id: 19, nom: "Peking University", ville: "Pékin", pays: "Chine", statut: "Public", domaine: "Sciences", frais: "À consulter", image: "/images/pu.jpg" },
  { id: 20, nom: "Xi'an Jiaotong-Liverpool University", ville: "Suzhou", pays: "Chine", statut: "Privé", domaine: "Ingénierie", frais: "À consulter", image: "/images/xlu.jpg" },
  { id: 21, nom: "The University of Tokyo", ville: "Tokyo", pays: "Japon", statut: "Public", domaine: "Sciences", frais: "À consulter", image: "/images/tuot.jpg" },
  { id: 22, nom: "Waseda University", ville: "Tokyo", pays: "Japon", statut: "Privé", domaine: "Gestion", frais: "À consulter", image: "/images/wu.jpg" },
  { id: 23, nom: "Universiti Malaya", ville: "Kuala Lumpur", pays: "Malaisie", statut: "Public", domaine: "Sciences", frais: "À consulter", image: "/images/um.jpg" },
  { id: 24, nom: "Taylor's University", ville: "Subang Jaya", pays: "Malaisie", statut: "Privé", domaine: "Gestion", frais: "À consulter", image: "/images/tu.jpg"},
  { id: 25, nom: "The University of Melbourne", ville: "Melbourne", pays: "Australie", statut: "Public", domaine: "Sciences", frais: "À consulter", image: "/images/tuom.jpg"},
  { id: 26, nom: "Bond University", ville: "Gold Coast", pays: "Australie", statut: "Privé", domaine: "Gestion", frais: "À consulter", image: "/images/bu.jpg" }
];


const pays = [
  { id: 1, nom: "Maroc", drapeau: "https://flagcdn.com/w80/ma.png" },
  { id: 2, nom: "Afrique du Sud", drapeau: "https://flagcdn.com/w80/za.png" },
  { id: 3, nom: "Sénégal", drapeau: "https://flagcdn.com/w80/sn.png" },
  { id: 4, nom: "France", drapeau: "https://flagcdn.com/w80/fr.png" },
  { id: 5, nom: "Suisse", drapeau: "https://flagcdn.com/w80/ch.png" },
  { id: 6, nom: "Allemagne", drapeau: "https://flagcdn.com/w80/de.png" },
  { id: 7, nom: "USA", drapeau: "https://flagcdn.com/w80/us.png" },
  { id: 8, nom: "Canada", drapeau: "https://flagcdn.com/w80/ca.png" },
  { id: 9, nom: "Argentine", drapeau: "https://flagcdn.com/w80/ar.png" },
  { id: 10, nom: "Chine", drapeau: "https://flagcdn.com/w80/cn.png" },
  { id: 11, nom: "Japon", drapeau: "https://flagcdn.com/w80/jp.png" },
  { id: 12, nom: "Malaisie", drapeau: "https://flagcdn.com/w80/my.png" },
  { id: 13, nom: "Australie", drapeau: "https://flagcdn.com/w80/au.png" }
];


function voirFiche(universite) {
  alert(
    "Établissement : " + universite.nom +
    "\nVille : " + universite.ville +
    "\nPays : " + universite.pays +
    "\nStatut : " + universite.statut +
    "\nDomaine : " + universite.domaine +
    "\nFrais : " + universite.frais
  );
}


function UniversityCard({ universite }) {
  return (
    <article className="university-card">
      <div className="university-image">
      <img
      src={universite.image}
      alt={universite.nom}
      />
      </div>

      <div className="university-info">
        <h3>{universite.nom}</h3>
        <p>{universite.ville}, {universite.pays}</p>

        <div className="tags">
          <span>{universite.statut}</span>
          <span>{universite.domaine}</span>
        </div>

        <h4>{universite.frais}</h4>

        <button onClick={() => voirFiche(universite)}>
          Voir la fiche
        </button>
      </div>
    </article>
  );
}


function afficherEtablissements() {
  const vedettes = etablissements.slice(0, 4);

  return (
    <section className="featured-section">
      <h2>Établissements à la une</h2>
      <p className="description">
        Une sélection d'universités mises en avant.
      </p>

      <div className="universities-grid">
        {vedettes.map((universite) => (
          <UniversityCard
            key={universite.id}
            universite={universite}
          />
        ))}
      </div>
    </section>
  );
}


function getNombreEtablissements(nomPays) {
  return etablissements.filter(
    (universite) => universite.pays === nomPays
  ).length;
}


function CountryCard({ destination }) {
  return (
    <article className="country-card">
      <div className="country-flag">
      <img
      src={destination.drapeau}
      alt={`Drapeau ${destination.nom}`}
      className="drapeau"
      />
      </div>
      <h3>{destination.nom}</h3>
      <p>{getNombreEtablissements(destination.nom)} établissements</p>
    </article>
  );
}


function afficherPays() {
  return (
    <section className="destinations-section">
      <h2>Destinations d'études</h2>
      <p className="description">
        Explorez un pays : universités, coût de la vie, bourses.
      </p>

      <div className="countries-grid">
        {pays.map((destination) => (
          <CountryCard
            key={destination.id}
            destination={destination}
          />
        ))}
      </div>
    </section>
  );
}


function Member2() {
  return (
    <main className="member2">
      {afficherEtablissements()}
      {afficherPays()}
    </main>
  );
}

export default Member2;
