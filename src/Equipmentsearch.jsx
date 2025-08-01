// TOP of file
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from './Navbar';

export default function EquipmentSearch() {
  const [cities, setCities] = useState([]);
  const [selectedCity, setSelectedCity] = useState('');
  const [equipment, setEquipment] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedEquip, setSelectedEquip] = useState(null);

  useEffect(() => {
    const fetchCities = async () => {
      try {
        const res = await axios.get('https://aushlink-server.onrender.com/api/equipment/cities');
        setCities(res.data);
      } catch (err) {
        console.error('Failed to load cities:', err);
      }
    };

    fetchCities();
  }, []);

  useEffect(() => {
    const fetchAllEquipments = async () => {
      setLoading(true);
      try {
        const res = await axios.post('https://aushlink-server.onrender.com/api/equipment/by-city', {
          city: '',
          equipment: ''
        });
        setResults(res.data);
      } catch (err) {
        console.error('Error loading all equipment:', err);
      }
      setLoading(false);
    };

    fetchAllEquipments();
  }, []);

  const searchEquipments = async () => {
    setLoading(true);
    try {
      const res = await axios.post('https://aushlink-server.onrender.com/api/equipment/by-city', {
        city: selectedCity,
        equipment: equipment.trim()
      });
      setResults(res.data);
    } catch (err) {
      console.error(err);
      alert('Error fetching equipment');
    }
    setLoading(false);
  };

  return (
    <>
      <Navbar />
      <div style={styles.container}>
        <h2 style={styles.title}>Search Equipments by City</h2>

        <div style={styles.form}>
          <select
            value={selectedCity}
            onChange={e => setSelectedCity(e.target.value)}
            style={styles.select}
          >
            <option value="">All Cities</option>
            {Array.isArray(cities) && cities.map(city => (
              <option key={city} value={city}>{city}</option>
            ))}
          </select>

          <input
            type="text"
            placeholder="Search equipment name (optional)"
            value={equipment}
            onChange={e => setEquipment(e.target.value)}
            style={styles.input}
          />

          <button onClick={searchEquipments} style={styles.button}>Search</button>
        </div>

        {loading ? (
          <p style={styles.loading}>🔄 Loading equipment...</p>
        ) : (
          <div style={styles.results}>
            {results.length === 0 ? (
              <p style={styles.noData}>No equipment found.</p>
            ) : (
              results.map((equip, index) => (
                <div
                  key={index}
                  className="cursor-pointer"
                  onClick={() => setSelectedEquip(equip)}
                >
                  <div className="flex flex-col md:flex-row justify-between items-center bg-white shadow-md rounded-2xl p-6 transition hover:shadow-xl h-full">
                    <div className="w-full md:w-2/3">
                      <h3 className="text-xl font-extrabold text-indigo-700 mb-2">{equip.equipment || 'Unnamed Equipment'}</h3>
                      {equip.condition && (
                        <p className="text-gray-700"><strong>Condition:</strong> {equip.condition}</p>
                      )}
                      {equip.contact && (
                        <p className="text-gray-700"><strong>Contact:</strong> {equip.contact}</p>
                      )}
                       {equip.donorCity && (
                        <p className="text-gray-700"><strong>City:</strong> {equip.donorCity}</p>
                      )}
                    </div>
                    <div className="mt-4 md:mt-0 md:ml-6">
                      {equip.imageUrl && (
                        <img
                          src={equip.imageUrl}
                          alt="equipment"
                          className="w-36 h-36 object-cover rounded-lg shadow-sm border"
                        />
                      )}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Modal Section */}
        {selectedEquip && (
          <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
            <div className="bg-white text-amber-500 rounded-xl shadow-lg max-w-xl w-full p-6 relative">
              <button
                className="absolute top-2 right-3 text-xl font-bold text-gray-700 hover:text-red-500"
                onClick={() => setSelectedEquip(null)}
              >
                ×
              </button>
              <h2 className="text-2xl font-bold mb-4 text-indigo-700">{selectedEquip.equipment}</h2>
              {selectedEquip.imageUrl && (
                <img src={selectedEquip.imageUrl} alt="equipment" className="w-full max-h-60 object-cover rounded-lg mb-4" />
              )}
              <p><strong>Condition:</strong> {selectedEquip.condition || 'N/A'}</p>
              <p><strong>Other Info:</strong> {selectedEquip.otherInfo || 'N/A'}</p>
              <hr className="my-4" />
              <h3 className="text-xl font-semibold mb-2">Donor Information</h3>
              <p><strong>Name:</strong> {selectedEquip.donorName}</p>
              <p><strong>Age:</strong> {selectedEquip.donorAge}</p>
              <p><strong>Gender:</strong> {selectedEquip.donorGender}</p>
              <p><strong>Address:</strong> {selectedEquip.donorAddress}</p>
              <p><strong>City:</strong> {selectedEquip.donorCity}</p>
              <p><strong>Email:</strong> {selectedEquip.email}</p>
              <p><strong>Contact:</strong> {selectedEquip.contact}</p>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

// styles remain unchanged
const styles = {
  // ... your existing style object
  container: {
    maxWidth: '90%',
    margin: '30px auto',
    padding: '20px',
    border: '1px solid #1e293b',
    borderRadius: '10px',
    background: '#0f172a',
    boxShadow: '0 0 15px rgba(0, 0, 0, 0.6)',
    color: '#f8fafc',
    fontFamily: `'Poppins', sans-serif`,
  },
  title: {
    textAlign: 'center',
    marginBottom: '20px',
    color: '#f1f5f9',
    fontSize: '28px',
    fontWeight: '700',
  },
  form: {
    display: 'flex',
    gap: '10px',
    marginBottom: '20px',
    flexWrap: 'wrap',
  },
  select: {
    padding: '10px',
    fontSize: '16px',
    flex: 1,
    background: '#1e293b',
    color: '#e2e8f0',
    border: '1px solid #334155',
    borderRadius: '6px',
    outline: 'none',
  },
  input: {
    padding: '10px',
    fontSize: '16px',
    flex: 2,
    background: '#1e293b',
    color: '#e2e8f0',
    border: '1px solid #334155',
    borderRadius: '6px',
    outline: 'none',
  },
  button: {
    padding: '12px 24px',
    fontSize: '16px',
    backgroundColor: '#22c55e',
    color: '#ffffff',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: '600',
    transition: 'background 0.3s ease',
  },
  loading: {
    textAlign: 'center',
    fontStyle: 'italic',
    color: '#94a3b8',
  },
  noData: {
    textAlign: 'center',
    color: '#64748b',
    fontSize: '16px',
    marginTop: '20px',
  },
};
