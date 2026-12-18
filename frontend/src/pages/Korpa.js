import React, { useState, useEffect } from "react";
import api from "../services/api";

function Korpa() {
  const [korpa, setKorpa] = useState([]);

  useEffect(() => {
    const k = JSON.parse(localStorage.getItem("korpa") || "[]");
    setKorpa(k);
  }, []);

  const ukloni = (index) => {
    const nova = korpa.filter((_, i) => i !== index);
    setKorpa(nova);
    localStorage.setItem("korpa", JSON.stringify(nova));
  };

  const naruci = async () => {
    const korisnik = JSON.parse(localStorage.getItem('korisnik'));
    if (!korisnik) { alert('Morate biti prijavljeni!'); return; }

    const stavke = korpa.map(item => ({
        kolicina: item.kolicina || 1,
        cenaPoJedinici: item.cena,
        popust: item.popust || 0,
        radnjaProizvodID: item.radnjaProizvodId
    }));

    const porudzbina = {
        datumPorudzbine: new Date().toISOString().split('T')[0],
        statusPorudzbine: 'NOVA',
        adresaDostave: korisnik.adresa,
        korisnikID: korisnik.korisnikID
    };

    try {
        await api.post('/porudzbine/naruci', { porudzbina, stavke });
        localStorage.removeItem('korpa');
        setKorpa([]);
        alert('Porudžbina je uspešno kreirana!');
    } catch (error) {
        alert('Porudzbina nije mogla da bude sacuvana.');
    }
};

  const izracunajUkupno = () => {
    return korpa.reduce((sum, p) => {
      const cenaPostPopusta = p.cena - (p.cena * (p.popust || 0)) / 100;
      return sum + cenaPostPopusta * (p.kolicina || 1);
    }, 0);
  };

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
    layout: {
      display: "flex",
      flexDirection: "column",
      gap: "32px",
      maxWidth: "1000px",
    },
    list: {
      display: "flex",
      flexDirection: "column",
      gap: "16px",
    },
    itemCard: {
      backgroundColor: "#ffffff",
      border: "1px solid #e5e5e0",
      padding: "20px 24px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      gap: "20px",
    },
    itemInfo: {
      flexGrow: 1,
    },
    itemTitle: {
      fontSize: "16px",
      fontWeight: "700",
      textTransform: "uppercase",
      margin: "0 0 4px 0",
      letterSpacing: "-0.3px",
    },
    itemDesc: {
      fontSize: "13px",
      color: "#555550",
      margin: "0 0 8px 0",
      lineHeight: "1.4",
    },
    itemPrice: {
      fontSize: "14px",
      fontWeight: "600",
      margin: 0,
    },
    removeBtn: {
      backgroundColor: "transparent",
      color: "#71716a",
      border: "none",
      fontSize: "11px",
      fontWeight: "600",
      textTransform: "uppercase",
      letterSpacing: "0.5px",
      cursor: "pointer",
      padding: "8px 12px",
      borderBottom: "1px solid transparent",
      transition: "all 0.15s ease",
    },
    summaryCard: {
      backgroundColor: "#ffffff",
      border: "1px solid #e5e5e0",
      padding: "24px",
      alignSelf: "flex-start",
      width: "100%",
      maxWidth: "360px",
    },
    summaryRow: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "baseline",
      marginBottom: "24px",
      paddingBottom: "12px",
      borderBottom: "1px solid #f0f0ed",
    },
    summaryLabel: {
      fontSize: "13px",
      color: "#71716a",
      textTransform: "uppercase",
      letterSpacing: "0.5px",
    },
    summaryPrice: {
      fontSize: "20px",
      fontWeight: "800",
    },
    orderBtn: {
      width: "100%",
      padding: "16px",
      backgroundColor: "#1a1a1a",
      color: "#ffffff",
      border: "none",
      fontSize: "12px",
      fontWeight: "700",
      textTransform: "uppercase",
      letterSpacing: "1px",
      cursor: "pointer",
      transition: "background-color 0.15s ease",
    },
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.header}>Tvoja Korpa</h2>

      {korpa.length === 0 ? (
        <p style={styles.emptyMessage}>Korpa je prazna!</p>
      ) : (
        <div style={styles.layout}>
          <div style={styles.list}>
            {korpa.map((p, i) => (
              <div key={i} style={styles.itemCard}>
                <div style={styles.itemInfo}>
                  <h3 style={styles.itemTitle}>{p.naziv}</h3>
                  <p style={styles.itemDesc}>{p.opis}</p>
                  <p style={styles.itemDesc}>Količina: {p.kolicina || 1}</p>
                  <p style={styles.itemPrice}>
                    {p.popust > 0 ? (
                      <>
                        <span
                          style={{
                            textDecoration: "line-through",
                            color: "#71716a",
                            marginRight: "8px",
                            fontSize: "13px",
                          }}
                        >
                          {p.cena * (p.kolicina || 1)} RSD
                        </span>
                        <span style={{ color: "#b91c1c" }}>
                          {(p.cena - (p.cena * p.popust) / 100) *
                            (p.kolicina || 1)}{" "}
                          RSD
                        </span>
                      </>
                    ) : (
                      `${p.cena * (p.kolicina || 1)} RSD`
                    )}
                  </p>
                </div>
                <button
                  onClick={() => ukloni(i)}
                  style={styles.removeBtn}
                  onMouseEnter={(e) => {
                    e.target.style.color = "#1a1a1a";
                    e.target.style.borderBottom = "1px solid #1a1a1a";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.color = "#71716a";
                    e.target.style.borderBottom = "1px solid transparent";
                  }}
                >
                  Ukloni
                </button>
              </div>
            ))}
          </div>

          <div style={styles.summaryCard}>
            <div style={styles.summaryRow}>
              <span style={styles.summaryLabel}>Ukupno</span>
              <span style={styles.summaryPrice}>{izracunajUkupno()} RSD</span>
            </div>
            <button
              onClick={naruci}
              style={styles.orderBtn}
              onMouseEnter={(e) => (e.target.style.backgroundColor = "#333333")}
              onMouseLeave={(e) => (e.target.style.backgroundColor = "#1a1a1a")}
            >
              Završi porudžbinu
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Korpa;
