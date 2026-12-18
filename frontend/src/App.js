import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Proizvodi from './pages/Proizvodi';
import Radnje from './pages/Radnje';
import Porudzbine from './pages/Porudzbine';
import Login from './pages/Login';
import Register from './pages/Register';
import Korpa from './pages/Korpa';
import Admin from './pages/Admin';

function App() {
  return (
    <Router>
      <Navbar />
      <div style={{ padding: '20px' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/proizvodi" element={<Proizvodi />} />
          <Route path="/radnje" element={<Radnje />} />
          <Route path="/porudzbine" element={<Porudzbine />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/korpa" element={<Korpa />} />
          <Route path="/admin" element={<Admin />} />

        </Routes>
      </div>
    </Router>
  );
}

export default App;