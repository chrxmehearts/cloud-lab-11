import React, { useState, useEffect } from 'react';
import { getDatabase, ref, push, onValue, remove } from "firebase/database";
import { useAuth } from '../AuthContext';

export default function GuestBook() {
  const [entries, setEntries] = useState([]);
  const [nick, setNick] = useState('');
  const [message, setMessage] = useState('');
  const { currentUser } = useAuth();
  
  // Pagination & Sorting states
  const [sortAsc, setSortAsc] = useState(true);
  const [limit, setLimit] = useState(10);

  useEffect(() => {
    const db = getDatabase();
    const entriesRef = ref(db, 'guestbook/entries');
    onValue(entriesRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const list = Object.entries(data).map(([key, value]) => ({
          id: key, ...value
        }));
        setEntries(list);
      } else {
        setEntries([]);
      }
    });
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const db = getDatabase();
    push(ref(db, 'guestbook/entries'), {
      nick,
      message,
      email: currentUser.email,
      timestamp: Date.now()
    });
    setNick('');
    setMessage('');
  };

  const handleDelete = (id) => {
    const db = getDatabase();
    remove(ref(db, `guestbook/entries/${id}`));
  };

  // Sorting Logic
  const sortedEntries = [...entries].sort((a, b) => {
      return sortAsc ? a.timestamp - b.timestamp : b.timestamp - a.timestamp;
  });

  // Pagination Logic
  const displayEntries = sortedEntries.slice(0, limit);

  return (
    <div className="container mt-4">
      <h2>Księga Gości</h2>
      <p>Zalogowany jako: {currentUser.email}</p>
      
      <form onSubmit={handleSubmit} className="mb-4">
        <input className="form-control mb-2" value={nick} onChange={e => setNick(e.target.value)} placeholder="Twój Nick" required />
        <textarea className="form-control mb-2" value={message} onChange={e => setMessage(e.target.value)} placeholder="Wiadomość" required />
        <button type="submit" className="btn btn-primary">Dodaj wpis</button>
      </form>

      <div className="d-flex justify-content-between mb-3">
        <button className="btn btn-outline-secondary" onClick={() => setSortAsc(!sortAsc)}>
            Sortuj: {sortAsc ? "Najstarsze" : "Najnowsze"}
        </button>
        <select className="form-select w-auto" onChange={(e) => setLimit(Number(e.target.value))}>
            <option value="10">10 wpisów</option>
            <option value="20">20 wpisów</option>
            <option value="30">30 wpisów</option>
        </select>
      </div>

      <div className="list-group">
        {displayEntries.map(entry => (
          <div key={entry.id} className="list-group-item d-flex justify-content-between align-items-center">
            <div>
                <strong>{entry.nick}</strong> <small className="text-muted">({new Date(entry.timestamp).toLocaleString()})</small>
                <p className="mb-0">{entry.message}</p>
            </div>
            {/* Admin Delete Button */}
            <button className="btn btn-danger btn-sm" onClick={() => handleDelete(entry.id)}>USUŃ</button>
          </div>
        ))}
      </div>
    </div>
  );
}