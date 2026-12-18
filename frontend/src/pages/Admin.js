import React, { useState, useEffect } from "react";
import { proizvodApi, radnjaApi, radnjaProizvodApi } from "../services/api";

function Admin() {
  const [proizvodi, setProizvodi] = useState([]);
  const [radnje, setRadnje] = useState([]);
  const [radnjaProizvodi, setRadnjaProizvodi] = useState([]);

  const [noviProizvod, setNoviProizvod] = useState({
    naziv: "",
    opis: "",
    velicina: "",
    slika: "",
  });
  const [novaRadnja, setNovaRadnja] = useState({
    naziv: "",
    adresa: "",
    telefon: "",
    email: "",
    radnoVreme: "",
  });
  const [novaVeza, setNovaVeza] = useState({
    penjackaRadnjaID: "",
    proizvodID: "",
    cena: "",
    stanje: "",
    popust: "",
  });

  const [izmenaProizvod, setIzmenaProizvod] = useState(null);
  const [izmenaRadnja, setIzmenaRadnja] = useState(null);
  const [izmenaVeza, setIzmenaVeza] = useState(null);

  const [aktivnaSekcija, setAktivnaSekcija] = useState("proizvodi");

  useEffect(() => {
    const korisnik = JSON.parse(localStorage.getItem("korisnik") || "{}");
    if (korisnik.uloga !== "ADMIN") {
      alert("Nemate pristup ovoj stranici!");
      window.location.href = "/";
    }
    loadAll();
  }, []);

  const loadAll = async () => {
    try {
      const p = await proizvodApi.getAll();
      setProizvodi(p.data);
      const r = await radnjaApi.getAll();
      setRadnje(r.data);
      const rp = await radnjaProizvodApi.getAll();
      setRadnjaProizvodi(rp.data);
    } catch (error) {
      console.error("Greška:", error);
    }
  };

  const dodajProizvod = async () => {
    try {
      await proizvodApi.save(noviProizvod);
      alert("Proizvod dodat!");
      setNoviProizvod({ naziv: "", opis: "", velicina: "", slika: "" });
      loadAll();
    } catch (error) {
      console.error(error);
    }
  };

  const sacuvajIzmenuProizvoda = async () => {
    try {
      await proizvodApi.update(izmenaProizvod.proizvodID, izmenaProizvod);
      alert("Proizvod izmenjen!");
      setIzmenaProizvod(null);
      loadAll();
    } catch (error) {
      console.error(error);
    }
  };

  const obrisiProizvod = async (id) => {
    if (window.confirm("Sigurno brišete proizvod?")) {
      try {
        await proizvodApi.delete(id);
        alert("Proizvod obrisan!");
        loadAll();
      } catch (error) {
        console.error(error);
      }
    }
  };

  const dodajRadnju = async () => {
    try {
      await radnjaApi.save(novaRadnja);
      alert("Radnja dodata!");
      setNovaRadnja({
        naziv: "",
        adresa: "",
        telefon: "",
        email: "",
        radnoVreme: "",
      });
      loadAll();
    } catch (error) {
      console.error(error);
    }
  };

  const sacuvajIzmenuRadnje = async () => {
    try {
      await radnjaApi.update(izmenaRadnja.penjackaRadnjaID, izmenaRadnja);
      alert("Radnja izmenjena!");
      setIzmenaRadnja(null);
      loadAll();
    } catch (error) {
      console.error(error);
    }
  };

  const obrisiRadnju = async (id) => {
    if (window.confirm("Sigurno brišete radnju?")) {
      try {
        await radnjaApi.delete(id);
        alert("Radnja obrisana!");
        loadAll();
      } catch (error) {
        console.error(error);
      }
    }
  };

  const dodajVezu = async () => {
    try {
      await radnjaProizvodApi.save({
        penjackaRadnjaID: parseInt(novaVeza.penjackaRadnjaID),
        proizvodID: parseInt(novaVeza.proizvodID),
        cena: parseFloat(novaVeza.cena),
        stanje: parseInt(novaVeza.stanje),
        popust: parseFloat(novaVeza.popust || 0),
      });
      alert("Proizvod dodat u radnju!");
      setNovaVeza({
        penjackaRadnjaID: "",
        proizvodID: "",
        cena: "",
        stanje: "",
        popust: "",
      });
      loadAll();
    } catch (error) {
      console.error(error);
    }
  };

  const sacuvajIzmenuVeze = async () => {
    try {
      await radnjaProizvodApi.update(izmenaVeza.id, {
        id: izmenaVeza.id,
        penjackaRadnjaID: izmenaVeza.penjackaRadnjaID,
        proizvodID: izmenaVeza.proizvodID,
        cena: parseFloat(izmenaVeza.cena),
        stanje: parseInt(izmenaVeza.stanje),
        popust: parseFloat(izmenaVeza.popust || 0),
      });
      alert("Veza izmenjena!");
      setIzmenaVeza(null);
      loadAll();
    } catch (error) {
      console.error(error);
    }
  };

  const getLabel = (field) => {
    const labels = {
      naziv: "Naziv",
      opis: "Opis",
      velicina: "Veličina",
      slika: "URL Slike",
      adresa: "Adresa",
      telefon: "Telefon",
      email: "Email",
      radnoVreme: "Radno vreme",
    };
    return labels[field] || field;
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
    mainHeader: {
      fontSize: "24px",
      fontWeight: "800",
      textTransform: "uppercase",
      letterSpacing: "1px",
      marginBottom: "32px",
      borderBottom: "1px solid #e5e5e0",
      paddingBottom: "12px",
    },
    navContainer: {
      display: "flex",
      gap: "12px",
      marginBottom: "40px",
    },
    tabBtn: (sekcija) => ({
      padding: "12px 24px",
      backgroundColor: aktivnaSekcija === sekcija ? "#1a1a1a" : "#ffffff",
      color: aktivnaSekcija === sekcija ? "#ffffff" : "#555550",
      border: "1px solid #e5e5e0",
      fontSize: "12px",
      fontWeight: "700",
      textTransform: "uppercase",
      letterSpacing: "1px",
      cursor: "pointer",
      transition: "all 0.15s ease",
    }),
    contentLayout: {
      display: "flex",
      gap: "40px",
      alignItems: "flex-start",
      flexWrap: "wrap",
    },
    formBox: {
      width: "100%",
      maxWidth: "360px",
      backgroundColor: "#ffffff",
      border: "1px solid #e5e5e0",
      padding: "32px 24px",
    },
    formHeader: {
      fontSize: "16px",
      fontWeight: "800",
      textTransform: "uppercase",
      letterSpacing: "0.5px",
      margin: "0 0 24px 0",
    },
    inputGroup: {
      marginBottom: "16px",
    },
    label: {
      display: "block",
      fontSize: "11px",
      fontWeight: "600",
      textTransform: "uppercase",
      letterSpacing: "0.5px",
      color: "#71716a",
      marginBottom: "6px",
    },
    input: {
      width: "100%",
      padding: "10px 14px",
      fontSize: "14px",
      backgroundColor: "#fbfbfa",
      border: "1px solid #e5e5e0",
      color: "#1a1a1a",
      borderRadius: "0px",
      boxSizing: "border-box",
      outline: "none",
    },
    btnPrimary: {
      width: "100%",
      padding: "14px",
      backgroundColor: "#1a1a1a",
      color: "#ffffff",
      border: "none",
      fontSize: "11px",
      fontWeight: "700",
      textTransform: "uppercase",
      letterSpacing: "1px",
      cursor: "pointer",
      marginTop: "8px",
    },
    btnCancel: {
      width: "100%",
      padding: "14px",
      backgroundColor: "#ffffff",
      color: "#71716a",
      border: "1px solid #e5e5e0",
      fontSize: "11px",
      fontWeight: "700",
      textTransform: "uppercase",
      letterSpacing: "1px",
      cursor: "pointer",
      marginTop: "8px",
    },
    tableContainer: {
      flex: 1,
      minWidth: "500px",
    },
    table: {
      width: "100%",
      borderCollapse: "collapse",
      backgroundColor: "#ffffff",
    },
    th: {
      padding: "14px 16px",
      backgroundColor: "#fbfbfa",
      borderBottom: "1px solid #e5e5e0",
      color: "#71716a",
      fontSize: "11px",
      fontWeight: "700",
      textTransform: "uppercase",
      letterSpacing: "0.5px",
      textAlign: "left",
    },
    td: {
      padding: "14px 16px",
      borderBottom: "1px solid #f0f0ed",
      color: "#1a1a1a",
      fontSize: "14px",
    },
    btnActionEdit: {
      padding: "6px 12px",
      backgroundColor: "#ffffff",
      color: "#1a1a1a",
      border: "1px solid #1a1a1a",
      fontSize: "11px",
      fontWeight: "600",
      textTransform: "uppercase",
      marginRight: "8px",
      cursor: "pointer",
    },
    btnActionDelete: {
      padding: "6px 12px",
      backgroundColor: "#ffffff",
      color: "#b91c1c",
      border: "1px solid #b91c1c",
      fontSize: "11px",
      fontWeight: "600",
      textTransform: "uppercase",
      cursor: "pointer",
    },
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.mainHeader}>Admin Panel</h2>

      <div style={styles.navContainer}>
        <button
          style={styles.tabBtn("proizvodi")}
          onClick={() => setAktivnaSekcija("proizvodi")}
        >
          Proizvodi
        </button>
        <button
          style={styles.tabBtn("radnje")}
          onClick={() => setAktivnaSekcija("radnje")}
        >
          Radnje
        </button>
        <button
          style={styles.tabBtn("veze")}
          onClick={() => setAktivnaSekcija("veze")}
        >
          Proizvodi u radnjama
        </button>
      </div>

      {aktivnaSekcija === "proizvodi" && (
        <div style={styles.contentLayout}>
          {!izmenaProizvod ? (
            <div style={styles.formBox}>
              <h3 style={styles.formHeader}>Dodaj Proizvod</h3>
              {["naziv", "opis", "velicina", "slika"].map((field) => (
                <div key={field} style={styles.inputGroup}>
                  <label style={styles.label}>{getLabel(field)}</label>
                  <input
                    type="text"
                    value={noviProizvod[field]}
                    onChange={(e) =>
                      setNoviProizvod({
                        ...noviProizvod,
                        [field]: e.target.value,
                      })
                    }
                    style={styles.input}
                  />
                </div>
              ))}
              <button onClick={dodajProizvod} style={styles.btnPrimary}>
                Dodaj Proizvod
              </button>
            </div>
          ) : (
            <div style={{ ...styles.formBox, borderColor: "#1a1a1a" }}>
              <h3 style={styles.formHeader}>Izmeni Proizvod</h3>
              {["naziv", "opis", "velicina", "slika"].map((field) => (
                <div key={field} style={styles.inputGroup}>
                  <label style={styles.label}>{getLabel(field)}</label>
                  <input
                    type="text"
                    value={izmenaProizvod[field] || ""}
                    onChange={(e) =>
                      setIzmenaProizvod({
                        ...izmenaProizvod,
                        [field]: e.target.value,
                      })
                    }
                    style={styles.input}
                  />
                </div>
              ))}
              <button
                onClick={sacuvajIzmenuProizvoda}
                style={styles.btnPrimary}
              >
                Sačuvaj
              </button>
              <button
                onClick={() => setIzmenaProizvod(null)}
                style={styles.btnCancel}
              >
                Otkaži
              </button>
            </div>
          )}

          <div style={styles.tableContainer}>
            <h3 style={styles.formHeader}>Lista proizvoda</h3>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>Naziv</th>
                  <th style={styles.th}>Opis</th>
                  <th style={styles.th}>Veličina</th>
                  <th style={styles.th}>Akcije</th>
                </tr>
              </thead>
              <tbody>
                {proizvodi.map((p) => (
                  <tr key={p.proizvodID}>
                    <td style={styles.td}>{p.naziv}</td>
                    <td style={styles.td}>{p.opis}</td>
                    <td style={styles.td}>{p.velicina}</td>
                    <td style={styles.td}>
                      <button
                        onClick={() => setIzmenaProizvod(p)}
                        style={styles.btnActionEdit}
                      >
                        Izmeni
                      </button>
                      <button
                        onClick={() => obrisiProizvod(p.proizvodID)}
                        style={styles.btnActionDelete}
                      >
                        Obriši
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {aktivnaSekcija === "radnje" && (
        <div style={styles.contentLayout}>
          {!izmenaRadnja ? (
            <div style={styles.formBox}>
              <h3 style={styles.formHeader}>Dodaj Radnju</h3>
              {["naziv", "adresa", "telefon", "email", "radnoVreme"].map(
                (field) => (
                  <div key={field} style={styles.inputGroup}>
                    <label style={styles.label}>{getLabel(field)}</label>
                    <input
                      type="text"
                      value={novaRadnja[field]}
                      onChange={(e) =>
                        setNovaRadnja({
                          ...novaRadnja,
                          [field]: e.target.value,
                        })
                      }
                      style={styles.input}
                    />
                  </div>
                ),
              )}
              <button onClick={dodajRadnju} style={styles.btnPrimary}>
                Dodaj Radnju
              </button>
            </div>
          ) : (
            <div style={{ ...styles.formBox, borderColor: "#1a1a1a" }}>
              <h3 style={styles.formHeader}>Izmeni Radnju</h3>
              {["naziv", "adresa", "telefon", "email", "radnoVreme"].map(
                (field) => (
                  <div key={field} style={styles.inputGroup}>
                    <label style={styles.label}>{getLabel(field)}</label>
                    <input
                      type="text"
                      value={izmenaRadnja[field] || ""}
                      onChange={(e) =>
                        setIzmenaRadnja({
                          ...izmenaRadnja,
                          [field]: e.target.value,
                        })
                      }
                      style={styles.input}
                    />
                  </div>
                ),
              )}
              <button onClick={sacuvajIzmenuRadnje} style={styles.btnPrimary}>
                Sačuvaj
              </button>
              <button
                onClick={() => setIzmenaRadnja(null)}
                style={styles.btnCancel}
              >
                Otkaži
              </button>
            </div>
          )}

          <div style={styles.tableContainer}>
            <h3 style={styles.formHeader}>Lista radnji</h3>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>Naziv</th>
                  <th style={styles.th}>Adresa</th>
                  <th style={styles.th}>Telefon</th>
                  <th style={styles.th}>Akcije</th>
                </tr>
              </thead>
              <tbody>
                {radnje.map((r) => (
                  <tr key={r.penjackaRadnjaID}>
                    <td style={styles.td}>{r.naziv}</td>
                    <td style={styles.td}>{r.adresa}</td>
                    <td style={styles.td}>{r.telefon}</td>
                    <td style={styles.td}>
                      <button
                        onClick={() => setIzmenaRadnja(r)}
                        style={styles.btnActionEdit}
                      >
                        Izmeni
                      </button>
                      <button
                        onClick={() => obrisiRadnju(r.penjackaRadnjaID)}
                        style={styles.btnActionDelete}
                      >
                        Obriši
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {aktivnaSekcija === "veze" && (
        <div style={styles.contentLayout}>
          {!izmenaVeza ? (
            <div style={styles.formBox}>
              <h3 style={styles.formHeader}>Dodaj proizvod u radnju</h3>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Radnja</label>
                <select
                  value={novaVeza.penjackaRadnjaID}
                  onChange={(e) =>
                    setNovaVeza({
                      ...novaVeza,
                      penjackaRadnjaID: e.target.value,
                    })
                  }
                  style={styles.input}
                >
                  <option value="">Izaberi radnju</option>
                  {radnje.map((r) => (
                    <option key={r.penjackaRadnjaID} value={r.penjackaRadnjaID}>
                      {r.naziv}
                    </option>
                  ))}
                </select>
              </div>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Proizvod</label>
                <select
                  value={novaVeza.proizvodID}
                  onChange={(e) =>
                    setNovaVeza({ ...novaVeza, proizvodID: e.target.value })
                  }
                  style={styles.input}
                >
                  <option value="">Izaberi proizvod</option>
                  {proizvodi.map((p) => (
                    <option key={p.proizvodID} value={p.proizvodID}>
                      {p.naziv}
                    </option>
                  ))}
                </select>
              </div>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Cena (RSD)</label>
                <input
                  type="number"
                  value={novaVeza.cena}
                  onChange={(e) =>
                    setNovaVeza({ ...novaVeza, cena: e.target.value })
                  }
                  style={styles.input}
                />
              </div>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Stanje na lageru</label>
                <input
                  type="number"
                  value={novaVeza.stanje}
                  onChange={(e) =>
                    setNovaVeza({ ...novaVeza, stanje: e.target.value })
                  }
                  style={styles.input}
                />
              </div>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Popust %</label>
                <input
                  type="number"
                  value={novaVeza.popust}
                  onChange={(e) =>
                    setNovaVeza({ ...novaVeza, popust: e.target.value })
                  }
                  style={styles.input}
                />
              </div>
              <button onClick={dodajVezu} style={styles.btnPrimary}>
                Dodaj u radnju
              </button>
            </div>
          ) : (
            <div style={{ ...styles.formBox, borderColor: "#1a1a1a" }}>
              <h3 style={styles.formHeader}>Izmeni cenu i stanje</h3>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Cena (RSD)</label>
                <input
                  type="number"
                  value={izmenaVeza.cena}
                  onChange={(e) =>
                    setIzmenaVeza({ ...izmenaVeza, cena: e.target.value })
                  }
                  style={styles.input}
                />
              </div>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Stanje</label>
                <input
                  type="number"
                  value={izmenaVeza.stanje}
                  onChange={(e) =>
                    setIzmenaVeza({ ...izmenaVeza, stanje: e.target.value })
                  }
                  style={styles.input}
                />
              </div>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Popust %</label>
                <input
                  type="number"
                  value={izmenaVeza.popust}
                  onChange={(e) =>
                    setIzmenaVeza({ ...izmenaVeza, popust: e.target.value })
                  }
                  style={styles.input}
                />
              </div>
              <button onClick={sacuvajIzmenuVeze} style={styles.btnPrimary}>
                Sačuvaj
              </button>
              <button
                onClick={() => setIzmenaVeza(null)}
                style={styles.btnCancel}
              >
                Otkaži
              </button>
            </div>
          )}

          <div style={styles.tableContainer}>
            <h3 style={styles.formHeader}>Proizvodi u radnjama</h3>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>Proizvod</th>
                  <th style={styles.th}>Radnja</th>
                  <th style={styles.th}>Cena</th>
                  <th style={styles.th}>Stanje</th>
                  <th style={styles.th}>Popust</th>
                  <th style={styles.th}>Akcije</th>
                </tr>
              </thead>
              <tbody>
                {radnjaProizvodi.map((rp) => (
                  <tr key={rp.id}>
                    <td style={styles.td}>{rp.nazivProizvoda}</td>
                    <td style={styles.td}>{rp.nazivRadnje}</td>
                    <td style={styles.td}>{rp.cena} RSD</td>
                    <td style={styles.td}>{rp.stanje}</td>
                    <td style={styles.td}>{rp.popust}%</td>
                    <td style={styles.td}>
                      <button
                        onClick={() => setIzmenaVeza(rp)}
                        style={styles.btnActionEdit}
                      >
                        Izmeni
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default Admin;
