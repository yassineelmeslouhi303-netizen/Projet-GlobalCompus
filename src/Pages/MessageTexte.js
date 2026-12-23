import { Link } from 'react-router-dom';

const PAGES_OK = ['/', '/etablissements', '/pays', '/formations', '/bourses',
  '/vie-campus', '/comparateur', '/evenements', '/contact'];

export default function MessageTexte({ texte }) {
  // sépare le texte en morceaux : les [texte](/chemin) sont isolés
  const morceaux = texte.split(/(\[[^\]]+\]\(\/[^)\s]*\))/g);
  return (
    <span style={{ whiteSpace: 'pre-wrap' }}>
      {morceaux.map((m, i) => {
        const r = m.match(/^\[([^\]]+)\]\((\/[^)\s]*)\)$/);
        if (r && PAGES_OK.includes(r[2])) {
          return <Link key={i} to={r[2]}>{r[1]}</Link>;
        }
        if (r) return <span key={i}>{r[1]}</span>; // chemin inconnu : texte seul
        return <span key={i}>{m}</span>;
      })}
    </span>
  );
}