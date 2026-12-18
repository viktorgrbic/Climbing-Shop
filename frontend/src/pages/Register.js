import React, { useState } from "react";
import { authApi } from "../services/api";

function Register() {
  const [form, setForm] = useState({
    username: "",
    password: "",
    email: "",
    ime: "",
    prezime: "",
    adresa: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleRegister = async () => {
    try {
      await authApi.register(form);
      alert("Uspešno ste se registrovali!");
      window.location.href = "/login";
    } catch (error) {
      alert(error.response?.data?.error || "Registracija nije uspela!");
    }
  };

  const getLabel = (field) => {
    const labels = {
      username: "Korisničko ime",
      password: "Lozinka",
      email: "Email adresa",
      ime: "Ime",
      prezime: "Prezime",
      adresa: "Adresa stanovanja",
    };
    return labels[field] || field;
  };

  const styles = {
    container: {
      minHeight: "90vh",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "#fbfbfa",
      color: "#1a1a1a",
      fontFamily:
        '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      padding: "40px 20px",
    },
    formBox: {
      width: "100%",
      maxWidth: "400px",
      backgroundColor: "#ffffff",
      border: "1px solid #e5e5e0",
      padding: "40px 32px",
    },
    header: {
      fontSize: "20px",
      fontWeight: "800",
      textTransform: "uppercase",
      letterSpacing: "1px",
      textAlign: "center",
      margin: "0 0 32px 0",
    },
    inputGroup: {
      marginBottom: "20px",
    },
    label: {
      display: "block",
      fontSize: "11px",
      fontWeight: "600",
      textTransform: "uppercase",
      letterSpacing: "0.5px",
      color: "#71716a",
      marginBottom: "8px",
    },
    input: {
      width: "100%",
      padding: "12px 16px",
      fontSize: "14px",
      backgroundColor: "#fbfbfa",
      border: "1px solid #e5e5e0",
      color: "#1a1a1a",
      borderRadius: "0px",
      boxSizing: "border-box",
      outline: "none",
      transition: "border-color 0.15s ease",
    },
    btn: {
      width: "100%",
      padding: "14px",
      backgroundColor: "#1a1a1a",
      color: "#ffffff",
      border: "none",
      fontSize: "12px",
      fontWeight: "700",
      textTransform: "uppercase",
      letterSpacing: "1px",
      cursor: "pointer",
      marginTop: "12px",
      transition: "background-color 0.15s ease",
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.formBox}>
        <h2 style={styles.header}>Kreiraj nalog</h2>

        {["username", "password", "email", "ime", "prezime", "adresa"].map(
          (field) => (
            <div key={field} style={styles.inputGroup}>
              <label style={styles.label}>{getLabel(field)}</label>
              <input
                type={field === "password" ? "password" : "text"}
                name={field}
                placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                value={form[field]}
                onChange={handleChange}
                style={styles.input}
                onFocus={(e) => (e.target.style.borderColor = "#1a1a1a")}
                onBlur={(e) => (e.target.style.borderColor = "#e5e5e0")}
              />
            </div>
          ),
        )}

        <button
          onClick={handleRegister}
          style={styles.btn}
          onMouseEnter={(e) => (e.target.style.backgroundColor = "#333333")}
          onMouseLeave={(e) => (e.target.style.backgroundColor = "#1a1a1a")}
        >
          Registruj se
        </button>
      </div>
    </div>
  );
}

export default Register;
