import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from './Navbar';

export default function DonorTable() {
  const [donors, setDonors] = useState([]);
  const [filterEmail, setFilterEmail] = useState('');
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    axios
      .get('https://aushlink-server.onrender.com/admin/donors')
      .then((res) => setDonors(res.data.donors || []))
      .catch(console.error);

    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const filteredDonors = donors.filter((donor) =>
    donor.email.toLowerCase().includes(filterEmail.toLowerCase())
  );

  const styles = {
  container: {
    padding: '2rem 1rem',
    minHeight: '100vh',
    fontFamily: 'Segoe UI, sans-serif',
    backgroundColor: '#121212', // dark background
    marginLeft: isMobile ? '0' : '200px',
    color: '#e5e7eb', // light text
    transition: 'margin-left 0.3s ease',
  },
  searchBox: {
    textAlign: 'center',
    marginBottom: '2rem',
  },
  input: {
    padding: '10px 16px',
    fontSize: '1rem',
    borderRadius: '8px',
    border: '1px solid #333',
    backgroundColor: '#1e1e1e',
    color: '#f3f4f6',
    width: '90%',
    maxWidth: '400px',
    outline: 'none',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fill, minmax(260px, 1fr))',
    gap: '20px',
    padding: '0 1rem',
  },
  card: {
    backgroundColor: '#1e1e1e',
    borderRadius: '12px',
    boxShadow: '0 4px 15px rgba(0,0,0,0.3)',
    padding: '20px',
    textAlign: 'center',
    transition: '0.3s ease',
  },
  profileImg: {
    width: '80px',
    height: '80px',
    borderRadius: '50%',
    objectFit: 'cover',
    marginBottom: '10px',
    border: '2px solid #444',
  },
  name: {
    fontSize: '1.2rem',
    fontWeight: 600,
    color: '#f3f4f6',
  },
  contact: {
    fontSize: '0.95rem',
    color: '#9ca3af',
    marginTop: '4px',
  },
  email: {
    fontSize: '0.9rem',
    color: '#6b7280',
    marginTop: '2px',
  },
  userType: {
    marginTop: '8px',
    fontSize: '0.85rem',
    color: '#10b981',
    backgroundColor: '#064e3b',
    padding: '4px 10px',
    borderRadius: '20px',
    display: 'inline-block',
    fontWeight: 600,
  },
  noResults: {
    textAlign: 'center',
    color: '#6b7280',
    fontSize: '1rem',
    marginTop: '60px',
  },
};


  return (
    <>
      <Navbar />
      <div style={styles.container}>
        <div style={styles.searchBox}>
          <input
            type="text"
            placeholder="🔍 Search donor by email..."
            value={filterEmail}
            onChange={(e) => setFilterEmail(e.target.value)}
            style={styles.input}
          />
        </div>

        {filteredDonors.length > 0 ? (
          <div style={styles.grid}>
            {filteredDonors.map((donor, idx) => (
              <div key={idx} style={styles.card}>
                <img
                  src={donor.profilePic}
                  alt={donor.name}
                  style={styles.profileImg}
                />
                <div style={styles.name}>{donor.name}</div>
                <div style={styles.contact}>📞 {donor.contact}</div>
                <div style={styles.email}>✉️ {donor.email}</div>
                <div style={styles.userType}>donor</div>
              </div>
            ))}
          </div>
        ) : (
          <p style={styles.noResults}>No donors found.</p>
        )}
      </div>
    </>
  );
}
