import { useState } from 'react';
import MessageTexte from './MessageTexte';
export default function Assistant() {
  const [messages, setMessages] = useState([]);
  const [texte, setTexte] = useState('');
  const [chargement, setChargement] = useState(false);

  const envoyer = async (e) => {
    e.preventDefault();
    if (!texte.trim()) return;

    const nouveaux = [...messages, { role: 'user', content: texte }];
    setMessages(nouveaux);
    setTexte('');
    setChargement(true);

    try {
      const res = await fetch('http://localhost:5000/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: nouveaux }),
      });
      const data = await res.json();
      setMessages([
        ...nouveaux,
        { role: 'assistant', content: data.reply || data.error },
      ]);
    } catch {
      setMessages([
        ...nouveaux,
        { role: 'assistant', content: 'Erreur de connexion au serveur.' },
      ]);
    } finally {
      setChargement(false);
    }
  };

  return (
    <div className="container py-4" style={{ maxWidth: 700 }}>
      <h2 style={{color:"white"}}>Assistant GlobalCampus</h2>

      <div className="p-3 mb-3 border rounded" style={{height: 350,overflowY: 'auto', backgroundColor:'white'}}>
        {messages.map((m, i) => (
          <div key={i} className={m.role === 'user' ? 'text-end mb-2' : 'mb-2'}>
            <span className={'d-inline-block p-2 rounded ' + (m.role === 'user' ? 'bg-primary text-white' : 'bg-light')}>
              <MessageTexte texte={m.content} />
            </span>
          </div>
        ))}
        {chargement && <div className="text-muted">L'assistant écrit...</div>}
      </div>
      <form onSubmit={envoyer} className="d-flex gap-2">
        <input
          className="form-control"
          placeholder="Posez votre question..."
          value={texte}
          onChange={(e) => setTexte(e.target.value)}
        />
        <button className="btn btn-gc-yellow" disabled={chargement}>Envoyer</button>
      </form>
    </div>
  );
}