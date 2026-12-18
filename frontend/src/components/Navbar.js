import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const korisnik = JSON.parse(localStorage.getItem("korisnik") || "{}");
  const isUlogovan = !!korisnik.username;
  const isAdmin = korisnik.uloga === "ADMIN";

  const handleLogout = () => {
    localStorage.removeItem("korisnik");
    alert("Uspešno ste se odjavili!");
    window.location.href = "/login";
  };

  const styles = {
    nav: {
      backgroundColor: "#ffffff",
      borderBottom: "1px solid #e5e5e0",
      padding: "20px 40px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    },
    logo: {
      color: "#1a1a1a",
      textDecoration: "none",
      fontSize: "16px",
      fontWeight: "800",
      textTransform: "uppercase",
      letterSpacing: "1.5px",
    },
    linksContainer: {
      display: "flex",
      gap: "24px",
      alignItems: "center",
    },
    link: {
      color: "#555550",
      textDecoration: "none",
      fontSize: "13px",
      fontWeight: "600",
      textTransform: "uppercase",
      letterSpacing: "0.5px",
      transition: "color 0.15s ease",
      background: "none",
      border: "none",
      padding: 0,
      font: "inherit",
      cursor: "pointer",
    },
  };

  return (
    <nav style={styles.nav}>
      <Link to="/" style={styles.logo}>
        P.SHOP
      </Link>

      <div style={styles.linksContainer}>
        <Link
          to="/proizvodi"
          style={styles.link}
          onMouseEnter={(e) => (e.target.style.color = "#1a1a1a")}
          onMouseLeave={(e) => (e.target.style.color = "#555550")}
        >
          Proizvodi
        </Link>
        <Link
          to="/radnje"
          style={styles.link}
          onMouseEnter={(e) => (e.target.style.color = "#1a1a1a")}
          onMouseLeave={(e) => (e.target.style.color = "#555550")}
        >
          Radnje
        </Link>
        <Link
          to="/porudzbine"
          style={styles.link}
          onMouseEnter={(e) => (e.target.style.color = "#1a1a1a")}
          onMouseLeave={(e) => (e.target.style.color = "#555550")}
        >
          Porudžbine
        </Link>
        <Link
          to="/korpa"
          style={styles.link}
          onMouseEnter={(e) => (e.target.style.color = "#1a1a1a")}
          onMouseLeave={(e) => (e.target.style.color = "#555550")}
        >
          Korpa
        </Link>
        
        {isAdmin && (
          <Link
            to="/admin"
            style={styles.link}
            onMouseEnter={(e) => (e.target.style.color = "#1a1a1a")}
            onMouseLeave={(e) => (e.target.style.color = "#555550")}
          >
            Admin
          </Link>
        )}

        {!isUlogovan ? (
          <>
            <Link
              to="/login"
              style={styles.link}
              onMouseEnter={(e) => (e.target.style.color = "#1a1a1a")}
              onMouseLeave={(e) => (e.target.style.color = "#555550")}
            >
              Login
            </Link>
            <Link
              to="/register"
              style={styles.link}
              onMouseEnter={(e) => (e.target.style.color = "#1a1a1a")}
              onMouseLeave={(e) => (e.target.style.color = "#555550")}
            >
              Register
            </Link>
          </>
        ) : (
          <button
            onClick={handleLogout}
            style={styles.link}
            onMouseEnter={(e) => (e.target.style.color = "#b91c1c")}
            onMouseLeave={(e) => (e.target.style.color = "#555550")}
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;