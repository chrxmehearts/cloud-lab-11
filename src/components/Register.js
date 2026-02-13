import React, { useState } from 'react';
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from '../firebase';
import { useNavigate } from 'react-router-dom';

export default function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      navigate('/guestbook');
    } catch (err) {
      setError("Błąd rejestracji: " + err.message);
    }
  };

  return (
    <div className="container mt-5">
      <h2>Rejestracja</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      <form onSubmit={handleRegister}>
        <div className="mb-3">
            <input type="email" className="form-control" placeholder="Email" onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div className="mb-3">
            <input type="password" className="form-control" placeholder="Hasło" onChange={(e) => setPassword(e.target.value)} required />
        </div>
        <button type="submit" className="btn btn-primary">Zarejestruj</button>
      </form>
    </div>
  );
}