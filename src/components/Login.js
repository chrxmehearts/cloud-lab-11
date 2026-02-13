import React, { useState } from 'react';
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from '../firebase';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate('/guestbook');
    } catch (err) {
      setError("Błąd logowania: Sprawdź dane.");
    }
  };

  return (
    <div className="container mt-5">
      <h2>Logowanie</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      <form onSubmit={handleLogin}>
        <div className="mb-3">
            <input type="email" className="form-control" placeholder="Email" onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div className="mb-3">
             <input type="password" className="form-control" placeholder="Hasło" onChange={(e) => setPassword(e.target.value)} required />
        </div>
        <button type="submit" className="btn btn-success">Zaloguj</button>
      </form>
    </div>
  );
}