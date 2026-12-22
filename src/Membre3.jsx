import { useState } from 'react';
import { etablissements } from './DataPays';
import './Membre3.css';

const formations = [
  { nom: 'Licence en informatique', domaine: 'Informatique', niveau: 'Licence', duree: '3 ans' },
  { nom: 'Master en gestion', domaine: 'Gestion', niveau: 'Master', duree: '2 ans' },
  { nom: 'Cycle ingénieur', domaine: 'Ingénierie', niveau: 'Cycle', duree: '5 ans' },
  { nom: 'Doctorat en médecine', domaine: 'Médecine', niveau: 'Doctorat', duree: '7 ans' },
];
const bourses = [
  { nom: 'Bourse d’excellence', pays: 'Canada', niveau: 'Master', montant: '10 000 €', limite: '15 mars' },
  { nom: 'Bourse de mobilité', pays: 'France', niveau: 'Licence', montant: '4 800 €', limite: '30 avril' },
  { nom: 'Aide au logement', pays: 'Allemagne', niveau: 'Tous niveaux', montant: '3 600 €', limite: '1er juin' },
];
const bases = {
  Afrique: { Public: 1000, Privé: 5000 }, Europe: { Public: 1800, Privé: 7500 },
  Amérique: { Public: 10000, Privé: 21000 }, Asie: { Public: 3500, Privé: 9500 },
  Océanie: { Public: 17000, Privé: 24000 },
};
const factors = { Licence: 1, Master: 1.18, Cycle: 1.12, Doctorat: 1.3 };
const universityById = (id) => etablissements.find((e) => e.id === Number(id));
const euros = (amount) => `${Math.round(amount / 50) * 50}`.replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' €';
function tuition(university, level) {
  const base = bases[university.continent]?.[university.statut] || 5000;
  return Math.round((base * (factors[level] || 1) + (university.id * 173) % 650) / 50) * 50;
}
function grant(bourse, university) {
  if (bourse.nom === 'Aide au logement') {
    return euros(({ Afrique: 700, Europe: 1400, Amérique: 1900, Asie: 1100, Océanie: 2100 })[university.continent] || 1000);
  }
  return euros(tuition(university, bourse.niveau) * (bourse.nom === 'Bourse d’excellence' ? 0.3 : 0.2));
}
function programs(university) {
  const domain = university.domaine;
  if (domain === 'Ingénierie') return ['Licence en sciences appliquées', 'Cycle ingénieur', 'Master en ingénierie'];
  if (domain?.toLowerCase().includes('hôtellerie')) return ['Licence en hôtellerie', 'Master en management hôtelier'];
  if (domain?.toLowerCase().includes('gestion')) return ['Licence en gestion', 'Master en commerce', 'Master en management'];
  return ['Licence en informatique', 'Master en gestion', 'Cycle ingénieur', 'Doctorat en médecine'];
}
function UniversityPicker({ value, onChange, label }) {
  return <label className="gc-m3-picker"><span>{label}</span><select value={value || ''} onChange={(e) => onChange(e.target.value)}><option value="">Choisir une université</option>{etablissements.map((e) => <option key={e.id} value={e.id}>{e.nom}</option>)}</select></label>;
}
function Formations() {
  const [choices, setChoices] = useState({});
  return <section className="gc-m3-section gc-m3-formations"><div className="gc-m3-wrap"><h1>Formations</h1><p>Filières et programmes par domaine, niveau et durée.</p><div className="gc-m3-grid gc-m3-four">{formations.map((f) => {
    const university = universityById(choices[f.nom]);
    return <article className="gc-m3-card" key={f.nom}><h2>{f.nom}</h2><p>{f.domaine} · {f.niveau} · {f.duree}</p><UniversityPicker label="Université" value={choices[f.nom]} onChange={(value) => setChoices((old) => ({ ...old, [f.nom]: value }))} />{university && <div className="gc-m3-details"><strong>{university.nom}</strong><span>{university.ville}, {university.pays} · {university.statut}</span><b>Parcours à explorer</b><ul>{programs(university).map((program) => <li key={program}>{program}</li>)}</ul><b>Budget simulé</b><span>{euros(tuition(university, f.niveau))} / an</span></div>}</article>;
  })}</div><small>Les parcours et budgets sont des exemples à confirmer auprès des établissements.</small></div></section>;
}
function Bourses() {
  const [choices, setChoices] = useState({});
  return <section className="gc-m3-section"><div className="gc-m3-wrap"><h1>Bourses d’études</h1><p>Les possibilités de financement, avec montant et date limite.</p><div className="gc-m3-grid gc-m3-three">{bourses.map((b) => {
    const university = universityById(choices[b.nom]);
    return <article className="gc-m3-card" key={b.nom}><h2>{b.nom}</h2><p>{university?.pays || b.pays} · {b.niveau}</p><strong>{university ? grant(b, university) : b.montant}</strong><p>Date limite indicative : {b.limite}</p><UniversityPicker label="Université" value={choices[b.nom]} onChange={(value) => setChoices((old) => ({ ...old, [b.nom]: value }))} />{university && <div className="gc-m3-details"><strong>{university.nom}</strong><span>{university.ville}, {university.pays}</span><span>Montant simulé, à confirmer.</span></div>}</article>;
  })}</div><small>Les bourses et montants présentés sont des simulations.</small></div></section>;
}
function Comparateur() {
  const [ids, setIds] = useState([15, 7, 11]);
  const selected = ids.map(universityById);
  return <section className="gc-m3-section"><div className="gc-m3-wrap"><h1>Comparateur</h1><p>Comparez les établissements côte à côte.</p><div className="gc-m3-table"><table><thead><tr><th>Critère</th>{selected.map((e, i) => <th key={i}><select aria-label={`Établissement ${i + 1}`} value={e.id} onChange={(event) => setIds((old) => old.map((id, index) => index === i ? Number(event.target.value) : id))}>{etablissements.filter((item) => item.id === e.id || !ids.includes(item.id)).map((item) => <option key={item.id} value={item.id}>{item.nom}</option>)}</select></th>)}</tr></thead><tbody>{[['Pays', 'pays'], ['Ville', 'ville'], ['Continent', 'continent'], ['Statut', 'statut'], ['Domaine', 'domaine'], ['Frais de scolarité', 'frais']].map(([label, field]) => <tr key={field}><td>{label}</td>{selected.map((e) => <td key={e.id}>{e[field] || 'À consulter'}</td>)}</tr>)}</tbody></table></div></div></section>;
}
export default function Membre3({ section }) {
  return <div className="gc-member3">{section === 'formations' ? <Formations /> : section === 'bourses' ? <Bourses /> : <Comparateur />}</div>;
}
