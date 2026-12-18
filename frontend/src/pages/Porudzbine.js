import React, { useState, useEffect } from "react";
import { porudzbinаApi } from "../services/api";

function Porudzbine() {
  const [porudzbine, setPorudzbine] = useState([]);

  useEffect(() => {
    const korisnik = JSON.parse(localStorage.getItem("korisnik") || "{}");
    porudzbinаApi
      .getByKorisnik(korisnik.korisnikID)
      .then((r) => setPorudzbine(r.data))
      .catch(console.error);
  }, []);

  const styles = {
    container: {
      minHeight: "100vh",
      backgroundColor: "#fbfbfa",
      color: "#1a1a1a",
      fontFamily:
        '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      padding: "40px 20px",
    },
    header: {
      fontSize: "24px",
      fontWeight: "800",
      textTransform: "uppercase",
      letterSpacing: "1px",
      marginBottom: "32px",
      borderBottom: "1px solid #e5e5e0",
      paddingBottom: "12px",
    },
    emptyMessage: {
      fontSize: "14px",
      color: "#71716a",
      textTransform: "uppercase",
      letterSpacing: "0.5px",
    },
    list: {
      display: "flex",
      flexDirection: "column",
      gap: "20px",
      maxWidth: "800px",
    },
    card: {
      backgroundColor: "#ffffff",
      border: "1px solid #e5e5e0",
      padding: "24px",
    },
    cardHeader: {
      display: "flex",
      justifyContent: "between",
      alignItems: "center",
      borderBottom: "1px solid #f0f0ed",
      paddingBottom: "12px",
      marginBottom: "16px",
    },
    title: {
      fontSize: "16px",
      fontWeight: "700",
      textTransform: "uppercase",
      margin: 0,
      letterSpacing: "-0.3px",
    },
    status: {
      fontSize: "11px",
      fontWeight: "700",
      textTransform: "uppercase",
      letterSpacing: "1px",
      backgroundColor: "#f4f4f3",
      padding: "4px 8px",
      color: "#1a1a1a",
    },
    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
      gap: "16px",
    },
    metaBlock: {
      display: "flex",
      flexDirection: "column",
    },
    label: {
      fontSize: "11px",
      color: "#71716a",
      textTransform: "uppercase",
      letterSpacing: "0.5px",
      marginBottom: "4px",
    },
    value: {
      fontSize: "14px",
      margin: 0,
      color: "#1a1a1a",
    },
    price: {
      fontSize: "14px",
      fontWeight: "700",
      margin: 0,
      color: "#1a1a1a",
    },
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.header}>Porudžbine</h2>

      {porudzbine.length === 0 ? (
        <p style={styles.emptyMessage}>Nema porudžbina!</p>
      ) : (
        <div style={styles.list}>
          {porudzbine.map((p) => (
            <div key={p.porudzbinalD} style={styles.card}>
              <div style={styles.cardHeader}>
                <h3 style={styles.title}>Porudžbina #{p.porudzbinalD}</h3>
                <span style={styles.status}>{p.statusPorudzbine}</span>
              </div>

              <div style={styles.grid}>
                <div style={styles.metaBlock}>
                  <span style={styles.label}>Datum</span>
                  <p style={styles.value}>{p.datumPorudzbine}</p>
                </div>

                <div style={styles.metaBlock}>
                  <span style={styles.label}>Adresa dostave</span>
                  <p style={styles.value}>{p.adresaDostave}</p>
                </div>

                <div style={styles.metaBlock}>
                  <span style={styles.label}>Ukupan iznos</span>
                  <p style={styles.price}>{p.ukupanIznos} RSD</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Porudzbine;
