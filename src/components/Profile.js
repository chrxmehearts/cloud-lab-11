import React from 'react';
import { useAuth } from '../AuthContext';

export default function Profile() {
  const { currentUser } = useAuth();

  return (
    <div className="container mt-5">
      <h2>Profil Użytkownika</h2>
      <div className="card">
        <div className="card-body">
            <h5 className="card-title">Dane konta</h5>
            <p className="card-text"><strong>Email:</strong> {currentUser?.email}</p>
            <p className="card-text"><strong>ID Użytkownika:</strong> {currentUser?.uid}</p>
            <button className="btn btn-warning">Edytuj dane (Demo)</button>
        </div>
      </div>
    </div>
  );
}