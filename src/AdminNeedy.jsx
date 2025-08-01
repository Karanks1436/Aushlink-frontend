import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from './Navbar';

export default function AllNeedies() {
  const [needies, setNeedies] = useState([]);
  const [filterEmail, setFilterEmail] = useState('');
  const [hoveredCard, setHoveredCard] = useState(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    axios
      .get('https://aushlink-server.onrender.com/admin/allneedies')
      .then((res) => setNeedies(res.data.needies || []))
      .catch(console.error);

    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const filteredNeedies = needies.filter((n) =>
    n.email.toLowerCase().includes(filterEmail.toLowerCase())
  );

 const styles = {
  container: {
    padding: '2rem 1rem',
    minHeight: '100vh',
    fontFamily: '"Poppins", sans-serif',
    background: 'linear-gradient(to right, #111827, #1f2937)', // dark gradient
    color: '#f3f4f6',
    marginLeft: isMobile ? '0' : '200px',
    transition: 'margin-left 0.3s ease',
  },
  inputBar: {
    display: 'flex',
    justifyContent: 'center',
    marginBottom: '2rem',
  },
  input: {
    padding: '12px 18px',
    fontSize: '1rem',
    borderRadius: '10px',
    border: '1px solid #374151',
    width: '100%',
    maxWidth: '400px',
    boxShadow: '0 2px 6px rgba(0,0,0,0.4)',
    background: '#1f2937',
    color: '#f9fafb',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '1.5rem',
  },
  card: {
    background: '#1e293b',
    borderRadius: '15px',
    padding: '1.5rem',
    boxShadow: '0 2px 10px rgba(0,0,0,0.5)',
    transition: 'transform 0.3s, box-shadow 0.3s',
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
  },
  cardHover: {
    transform: 'translateY(-6px)',
    boxShadow: '0 8px 24px rgba(0,0,0,0.6)',
  },
  profilePic: {
    width: '70px',
    height: '70px',
    borderRadius: '50%',
    objectFit: 'cover',
    border: '2px solid #38bdf8', // teal-ish blue
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: '1.1rem',
    fontWeight: 600,
    marginBottom: '4px',
    color: '#e5e7eb',
  },
  contact: {
    fontSize: '0.95rem',
    color: '#9ca3af',
  },
  email: {
    fontSize: '0.85rem',
    color: '#6b7280',
  },
  type: {
    marginTop: '6px',
    fontSize: '0.8rem',
    fontWeight: 500,
    color: '#fef2f2',
    background: '#be123c', // soft red
    display: 'inline-block',
    padding: '2px 10px',
    borderRadius: '20px',
  },
  noResult: {
    textAlign: 'center',
    marginTop: '4rem',
    fontSize: '1rem',
    color: '#9ca3af',
  },
};


  return (
    <>
      <Navbar />
      <div style={styles.container}>
        <div style={styles.inputBar}>
          <input
            type="text"
            placeholder="Search needy by email..."
            value={filterEmail}
            onChange={(e) => setFilterEmail(e.target.value)}
            style={styles.input}
          />
        </div>

        {filteredNeedies.length ? (
          <div style={styles.grid}>
            {filteredNeedies.map((needy, idx) => (
              <div
                key={idx}
                style={{
                  ...styles.card,
                  ...(hoveredCard === idx ? styles.cardHover : {}),
                }}
                onMouseEnter={() => setHoveredCard(idx)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                {/* Uncomment if using profile pic */}
                {/* <img src={needy.profilePic} alt={needy.name} style={styles.profilePic} /> */}
                <div style={styles.info}>
                  <div style={styles.name}>{needy.name}</div>
                  <div style={styles.contact}>📞 {needy.contact}</div>
                  <div style={styles.email}>✉️ {needy.email}</div>
                  <div style={styles.type}>👤 {needy.userType || "Needy"}</div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p style={styles.noResult}>No needies found.</p>
        )}
      </div>
    </>
  );
}
