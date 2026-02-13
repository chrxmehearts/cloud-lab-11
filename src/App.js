import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { AuthProvider, useAuth } from './AuthContext';
import Register from './components/Register';
import Login from './components/Login';
import GuestBook from './components/GuestBook';
import Profile from './components/Profile';
import PrivateRoute from './components/PrivateRoute';

function Navigation() {
    const { currentUser, logout } = useAuth();
    return (
        <nav className="navbar navbar-expand-lg navbar-light bg-light mb-4">
            <div className="container">
                <Link className="navbar-brand" to="/">Lab 11</Link>
                <div className="navbar-nav">
                    {!currentUser && <Link className="nav-link" to="/register">Rejestracja</Link>}
                    {!currentUser && <Link className="nav-link" to="/login">Logowanie</Link>}
                    {currentUser && (
                        <>
                            <Link className="nav-link" to="/guestbook">Księga Gości</Link>
                            <Link className="nav-link" to="/profile">Profil</Link>
                            <button onClick={logout} className="btn btn-outline-danger ms-2">Wyloguj</button>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <Navigation />
        <Routes>
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/guestbook" element={<PrivateRoute><GuestBook /></PrivateRoute>} />
          <Route path="/profile" element={<PrivateRoute><Profile /></PrivateRoute>} />
          <Route path="/" element={<div className="container"><h1>Strona główna</h1></div>} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;