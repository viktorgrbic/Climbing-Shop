import React, { useState, useEffect } from "react";
import { radnjaProizvodApi } from "../services/api";

function Proizvodi() {
  const [proizvodi, setProizvodi] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    loadProizvodi();
  }, []);

  const loadProizvodi = async () => {
    try {
      const response = await radnjaProizvodApi.getAll();
      setProizvodi(response.data);
    } catch (error) {
      console.error("Greška:", error);
    }
  };

  const dodajUKorpu = (p) => {
    const kolicina = parseInt(prompt("Unesite kolicinu:", "1")) || 1;
    const korpa = JSON.parse(localStorage.getItem("korpa") || "[]");
    const postojeci = korpa.find((item) => item.radnjaProizvodId === p.id);
    if (postojeci) {
      postojeci.kolicina += kolicina;
    } else {
      korpa.push({
        radnjaProizvodId: p.id,
        naziv: p.nazivProizvoda,
        opis: p.opisProizvoda,
        cena: p.cena,
        popust: p.popust,
        nazivRadnje: p.nazivRadnje,
        kolicina: kolicina,
      });
    }
    localStorage.setItem("korpa", JSON.stringify(korpa));
    alert("Dodato u korpu!");
  };

  const filtriraniProizvodi = proizvodi.filter(
    (p) =>
      p.nazivProizvoda.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.opisProizvoda.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const styles = {
    container: {
      minHeight: "100vh",
      backgroundColor: "#fbfbfa",
      color: "#1a1a1a",
      fontFamily:
        '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      padding: "40px 20px",
    },
    headerContainer: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      flexWrap: "wrap",
      gap: "20px",
      marginBottom: "32px",
      borderBottom: "1px solid #e5e5e0",
      paddingBottom: "16px",
    },
    header: {
      fontSize: "24px",
      fontWeight: "800",
      textTransform: "uppercase",
      letterSpacing: "1px",
      margin: 0,
    },
    searchInput: {
      padding: "10px 16px",
      fontSize: "14px",
      backgroundColor: "#ffffff",
      border: "1px solid #e5e5e0",
      color: "#1a1a1a",
      borderRadius: "0px",
      outline: "none",
      width: "100%",
      maxWidth: "300px",
      boxSizing: "border-box",
      transition: "border-color 0.15s ease",
    },
    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
      gap: "32px",
    },
    card: {
      backgroundColor: "#ffffff",
      border: "1px solid #e5e5e0",
      padding: "24px",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
    },
    title: {
      fontSize: "18px",
      fontWeight: "700",
      textTransform: "uppercase",
      margin: "0 0 8px 0",
      letterSpacing: "-0.3px",
    },
    desc: {
      fontSize: "14px",
      color: "#555550",
      lineHeight: "1.4",
      margin: "0 0 20px 0",
      flexGrow: 1,
    },
    metaSection: {
      borderTop: "1px solid #f0f0ed",
      paddingTop: "16px",
      marginBottom: "20px",
    },
    metaText: {
      fontSize: "12px",
      color: "#71716a",
      margin: "0 0 4px 0",
      textTransform: "uppercase",
      letterSpacing: "0.5px",
    },
    priceContainer: {
      display: "flex",
      alignItems: "baseline",
      gap: "10px",
      marginBottom: "20px",
    },
    price: {
      fontSize: "16px",
      fontWeight: "700",
    },
    discount: {
      fontSize: "12px",
      color: "#b91c1c",
      fontWeight: "600",
      textTransform: "uppercase",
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
      transition: "background-color 0.15s ease",
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.headerContainer}>
        <h2 style={styles.header}>Katalog Proizvoda</h2>
        <input
          type="text"
          placeholder="Pretraži proizvode..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={styles.searchInput}
          onFocus={(e) => (e.target.style.borderColor = "#1a1a1a")}
          onBlur={(e) => (e.target.style.borderColor = "#e5e5e0")}
        />
      </div>

      <div style={styles.grid}>
        {filtriraniProizvodi.map((p) => (
          <div key={p.id} style={styles.card}>
            <div>
              <h3 style={styles.title}>{p.nazivProizvoda}</h3>
              <p style={styles.desc}>{p.opisProizvoda}</p>
            </div>

            <div>
              <div style={styles.metaSection}>
                <p style={styles.metaText}>Lokacija: {p.nazivRadnje}</p>
                <p style={styles.metaText}>Adresa: {p.adresaRadnje}</p>
              </div>

              <div style={styles.priceContainer}>
                <span style={styles.price}>{p.cena} RSD</span>
                {p.popust > 0 && (
                  <span style={styles.discount}>-{p.popust}%</span>
                )}
              </div>

              <button
                onClick={() => dodajUKorpu(p)}
                style={styles.btn}
                onMouseEnter={(e) =>
                  (e.target.style.backgroundColor = "#333333")
                }
                onMouseLeave={(e) =>
                  (e.target.style.backgroundColor = "#1a1a1a")
                }
              >
                Dodaj u korpu
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Proizvodi;
