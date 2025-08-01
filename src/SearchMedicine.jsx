import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from './Navbar';
export default function CityMedicineSearch() {
  const [cities, setCities] = useState([]);
  const [selectedCity, setSelectedCity] = useState('');
  const [medicine, setMedicine] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedMedicine, setSelectedMedicine] = useState(null); // for modal

  // Fetch all available cities
  useEffect(() => {
    const fetchCities = async () => {
      try {
        const res = await axios.get('https://aushlink-server.onrender.com/api/medicines/cities');
        setCities(res.data);
      } catch (err) {
        console.error('Failed to load cities:', err);
      }
    };
    fetchCities();
  }, []);

  // Fetch all medicines initially
  useEffect(() => {
    const fetchAllMedicines = async () => {
      setLoading(true);
      try {
        const res = await axios.post('https://aushlink-server.onrender.com/api/medicines/by-city', {
          city: '',
          medicine: '',
        });
        setResults(res.data);
      } catch (err) {
        console.error('Error loading all medicines:', err);
      }
      setLoading(false);
    };
    fetchAllMedicines();
  }, []);

  // Handle search
  const handleSearch = async () => {
    if (!medicine.trim() && !selectedCity) {
      alert('Please select a city or enter a medicine name.');
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post('https://aushlink-server.onrender.com/api/medicines/by-city', {
        city: selectedCity,
        medicine: medicine.trim(),
      });
      setResults(res.data);
    } catch (err) {
      console.error('Search failed:', err);
      alert('Error fetching medicines.');
    }
    setLoading(false);
  };

  return (
    <div style={styles.container}>
      <Navbar/>
      <h1 style={styles.heading}>💊 Search Medicines by City</h1>

      <div style={styles.controls}>
        <select
          value={selectedCity}
          onChange={(e) => setSelectedCity(e.target.value)}
          style={styles.select}
        >
          <option value="">-- Select City --</option>
          {Array.isArray(cities) &&
            cities.map((city, index) => (
              <option key={index} value={city}>
                {city}
              </option>
            ))}
        </select>

        <input
          type="text"
          placeholder="Enter medicine name"
          value={medicine}
          onChange={(e) => setMedicine(e.target.value)}
          style={styles.input}
        />

        <button onClick={handleSearch} style={styles.button}>
          Search
        </button>
      </div>

      {loading ? (
        <p style={styles.loading}>🔄 Loading...</p>
      ) : results.length === 0 ? (
        <p style={styles.noData}>No medicines found.</p>
      ) : (
        <div style={styles.grid}>
          {results.map((med, index) => (
            <div key={index} style={styles.card} onClick={() => setSelectedMedicine(med)}>
              {med.imageUrl && (
                <img
                  src={med.imageUrl}
                  alt="medicine"
                  style={styles.image}
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
              )}
              <h3 style={styles.cardTitle}>{med.medicine || med.name || 'Unnamed Medicine'}</h3>
              <p style={styles.cardText}><strong>City:</strong> {med.donor?.city || 'N/A'}</p>
              <p style={styles.cardText}><strong>Company:</strong> {med.company || 'N/A'}</p>
              <p style={styles.cardText}>
                <strong>Expiry:</strong>{' '}
                {med.expiryDate ? new Date(med.expiryDate).toLocaleDateString() : 'N/A'}
              </p>
              <p style={styles.cardText}>
                <strong>Email:</strong>{' '}
                {med.email ? (
                  <a href={`tel:${med.email}`} style={{ color: '#60a5fa' }}>
                    {med.email}
                  </a>
                ) : (
                  'N/A'
                )}
              </p>
              <p>click for more details</p>
            </div>
          ))}
        </div>
      )}

      {selectedMedicine && (
        <div style={modalStyles.overlay} onClick={() => setSelectedMedicine(null)}>
          <div style={modalStyles.modal} onClick={(e) => e.stopPropagation()}>
            <h2 style={modalStyles.title}>{selectedMedicine.medicine || selectedMedicine.name}</h2>
            <p><strong>City:</strong> {selectedMedicine.donor?.city || 'N/A'}</p>
            <p><strong>Company:</strong> {selectedMedicine.company || 'N/A'}</p>
            <p><strong>Quantity:</strong> {selectedMedicine.qty ?? 'N/A'}</p>
            <p><strong>Expiry:</strong> {selectedMedicine.expiryDate ? new Date(selectedMedicine.expiryDate).toLocaleDateString() : 'N/A'}</p>
            <p><strong>Packing:</strong> {selectedMedicine.packing || 'N/A'}</p>
            <p><strong>Other Info:</strong> {selectedMedicine.otherInfo || '—'}</p>
            <p><strong>Contact:</strong> {selectedMedicine.contact || selectedMedicine.donor?.contact || 'N/A'}</p>
            <p><strong>Email:</strong> {selectedMedicine.email || selectedMedicine.donor?.email || 'N/A'}</p>
            <button onClick={() => setSelectedMedicine(null)} style={modalStyles.button}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    backgroundColor: 'black',
    color: '#f1f5f9',
    minHeight: '100vh',
    padding: '2rem',
    fontFamily: 'Segoe UI, sans-serif',
  },
  heading: {
    fontSize: '2rem',
    marginBottom: '2rem',
    textAlign: 'center',
    color: '#e2e8f0',
  },
  controls: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '1rem',
    justifyContent: 'center',
    marginBottom: '2rem',
  },
  select: {
    padding: '0.6rem',
    fontSize: '1rem',
    borderRadius: '8px',
    border: '1px solid #334155',
    backgroundColor: '#1e293b',
    color: '#e2e8f0',
    minWidth: '160px',
  },
  input: {
    padding: '0.6rem',
    fontSize: '1rem',
    borderRadius: '8px',
    border: '1px solid #334155',
    backgroundColor: '#1e293b',
    color: '#e2e8f0',
    flex: '1',
    minWidth: '200px',
  },
  button: {
    padding: '0.6rem 1.2rem',
    fontSize: '1rem',
    borderRadius: '8px',
    border: 'none',
    backgroundColor: '#22c55e',
    color: '#fff',
    cursor: 'pointer',
    minWidth: '100px',
  },
  loading: {
    textAlign: 'center',
    fontStyle: 'italic',
    color: '#94a3b8',
  },
  noData: {
    textAlign: 'center',
    color: '#64748b',
    fontStyle: 'italic',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '1.5rem',
  },
  card: {
    backgroundColor: 'black',
    borderRadius: '12px',
    border:"2px solid white",
    padding: '1rem',
    boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
    transition: 'transform 0.2s ease-in-out',
    cursor: 'pointer',
  },
  image: {
    width: '100%',
    height: '160px',
    objectFit: 'cover',
    borderRadius: '8px',
    marginBottom: '0.75rem',
    border: '1px solid #334155',
  },
  cardTitle: {
    fontSize: '1.25rem',
    fontWeight: 'bold',
    marginBottom: '0.5rem',
    color: '#38bdf8',
  },
  cardText: {
    fontSize: '0.95rem',
    color: '#cbd5e1',
    marginBottom: '0.3rem',
  },
};

const modalStyles = {
  overlay: {
    position: 'fixed',
    top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.8)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 9999,
  },
  modal: {
    backgroundColor: '#1e293b',
    padding: '2rem',
    borderRadius: '10px',
    maxWidth: '500px',
    width: '100%',
    color: '#f1f5f9',
    boxShadow: '0 0 15px rgba(255,255,255,0.2)',
  },
  title: {
    fontSize: '1.5rem',
    marginBottom: '1rem',
    color: '#38bdf8',
  },
  button: {
    marginTop: '1rem',
    padding: '0.5rem 1rem',
    backgroundColor: '#ef4444',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
  },
};
