import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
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
    content: {
      maxWidth: '600px',
      textAlign: 'center',
    },
    brandBadge: {
      fontSize: '12px',
      fontWeight: '600',
      textTransform: 'uppercase',
      letterSpacing: '2px',
      color: '#71716a',
      marginBottom: '16px',
      display: 'block',
    },
    title: {
      fontSize: '42px',
      fontWeight: '800',
      textTransform: 'uppercase',
      letterSpacing: '-0.5px',
      lineHeight: '1.1',
      color: '#111111',
      margin: '0 0 16px 0',
    },
    subtitle: {
      fontSize: '16px',
      color: '#555550',
      lineHeight: '1.5',
      maxWidth: '420px',
      margin: '0 auto 36px auto',
    },
    buttonGroup: {
      display: 'flex',
      justifyContent: 'center',
      gap: '12px',
    },
    btn: {
      display: 'inline-block',
      padding: '12px 24px',
      fontSize: '14px',
      fontWeight: '650',
      textTransform: 'uppercase',
      letterSpacing: '1px',
      textDecoration: 'none',
      borderRadius: '0px',
      transition: 'all 0.15s ease',
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        
        <span style={styles.brandBadge}>P.SHOP / OPREMA</span>
        
        <h1 style={styles.title}>
          SVE ZA VERTIKALU <br /> NA JEDNOM MESTU.
        </h1>
        
        <p style={styles.subtitle}>
          Tehnički hardver, užad, pojasevi i penjačice. Proveri dostupnost u radnjama ili prelistaj naš katalog.
        </p>
        
        <div style={styles.buttonGroup}>
          <Link 
            to="/proizvodi" 
            style={{
              ...styles.btn,
              backgroundColor: '#1a1a1a',
              color: '#ffffff',
            }}
          >
            Svi proizvodi
          </Link>
          
          <Link 
            to="/radnje" 
            style={{
              ...styles.btn,
              backgroundColor: 'transparent',
              color: '#1a1a1a',
              border: '1px solid #1a1a1a',
            }}
          >
            Lokacije radnji
          </Link>
        </div>

      </div>
    </div>
  );
}

export default Home;