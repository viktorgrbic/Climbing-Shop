import React, { useState } from "react";
import { authApi } from '../services/api';

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const response = await authApi.login(username, password);
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("korisnik", JSON.stringify(response.data));
      alert("Uspešno ste se prijavili!");
      window.location.href = "/";
    } catch (error) {
      alert("Pogresno korisnicko ime ili lozinka!");
    }
  };

  const styles = {
    container: {
      minHeight: '80vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: '#fbfbfa',
      color: '#1a1a1a',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      padding: '0 20px',
    },
    formBox: {
      width: '100%',
      maxWidth: '360px',
      backgroundColor: '#ffffff',
      border: '1px solid #e5e5e0',
      padding: '40px 32px',
    },
    header: {
      fontSize: '20px',
      fontWeight: '800',
      textTransform: 'uppercase',
      letterSpacing: '1px',
      textAlign: 'center',
      margin: '0 0 32px 0',
    },
    inputGroup: {
      marginBottom: '20px',
    },
    label: {
      display: 'block',
      fontSize: '11px',
      fontWeight: '600',
      textTransform: 'uppercase',
      letterSpacing: '0.5px',
      color: '#71716a',
      marginBottom: '8px',
    },
    input: {
      width: '100%',
      padding: '12px 16px',
      fontSize: '14px',
      backgroundColor: '#fbfbfa',
      border: '1px solid #e5e5e0',
      color: '#1a1a1a',
      borderRadius: '0px',
      boxSizing: 'border-box',
      outline: 'none',
      transition: 'border-color 0.15s ease',
    },
    btn: {
      width: '100%',
      padding: '14px',
      backgroundColor: '#1a1a1a',
      color: '#ffffff',
      border: 'none',
      fontSize: '12px',
      fontWeight: '700',
      textTransform: 'uppercase',
      letterSpacing: '1px',
      cursor: 'pointer',
      marginTop: '12px',
      transition: 'background-color 0.15s ease',
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.formBox}>
        <h2 style={styles.header}>Prijava na profil</h2>
        
        <div style={styles.inputGroup}>
          <label style={styles.label}>Korisničko ime</label>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={styles.input}
            onFocus={(e) => e.target.style.borderColor = '#1a1a1a'}
            onBlur={(e) => e.target.style.borderColor = '#e5e5e0'}
          />
        </div>

        <div style={styles.inputGroup}>
          <label style={styles.label}>Lozinka</label>
          <input
            type="password"
            placeholder="Lozinka"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={styles.input}
            onFocus={(e) => e.target.style.borderColor = '#1a1a1a'}
            onBlur={(e) => e.target.style.borderColor = '#e5e5e0'}
          />
        </div>

        <button
          onClick={handleLogin}
          style={styles.btn}
          onMouseEnter={(e) => e.target.style.backgroundColor = '#333333'}
          onMouseLeave={(e) => e.target.style.backgroundColor = '#1a1a1a'}
        >
          Prijavi se
        </button>
      </div>
    </div>
  );
}

export default Login;