import React, { useState, useEffect } from 'react';
import { radnjaApi } from '../services/api';

function Radnje() {
  const [radnje, setRadnje] = useState([]);

  useEffect(() => {
    radnjaApi.getAll().then(r => setRadnje(r.data)).catch(console.error);
  }, []);

  return (
    <div>
      <h2>Penjačke Radnje</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
        {radnje.map(r => (
          <div key={r.penjackaRadnjaID} style={{
            border: '1px solid #ddd',
            borderRadius: '8px',
            padding: '15px',
            width: '250px',
            boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
          }}>
            <h3>{r.naziv}</h3>
            <p>📍 {r.adresa}</p>
            <p>📞 {r.telefon}</p>
            <p>✉️ {r.email}</p>
            <p>🕐 {r.radnoVreme}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Radnje;