import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from './Navbar';
import { useNavigate } from 'react-router-dom';

export default function MedicineList() {
  const [email, setEmail] = useState('');
  const [medicines, setMedicines] = useState([]);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const navigate = useNavigate();

  const fetchMedicinesByEmail = async (emailToFetch) => {
    try {
      const response = await axios.get(`https://aushlink-server.onrender.com/medicine/find?email=${emailToFetch}`);
      if (response.data && Array.isArray(response.data)) {
        setMedicines(response.data);
      } else {
        alert("No medicines found for this email.");
      }
    } catch (err) {
      console.error(err);
      alert("Failed to fetch medicines");
    }
  };

  const handleEdit = (medicine) => {
    navigate('/donor-availmedicine', { state: { medicine } });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this medicine?")) return;
    try {
      await axios.delete(`https://aushlink-server.onrender.com/medicine/delete/${id}`);
      alert("Deleted successfully");
      setMedicines(prev => prev.filter(med => med._id !== id));
    } catch (err) {
      console.error(err);
      alert("Delete failed");
    }
  };

  useEffect(() => {
    const storedEmail = localStorage.getItem('email');
    if (storedEmail) {
      setEmail(storedEmail);
      fetchMedicinesByEmail(storedEmail);
    }

    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

const styles = {
  page: {
    maxWidth: '95%',
    margin: isMobile ? '1rem auto' : '50px auto',
    padding: isMobile ? '20px' : '40px 30px',
    fontFamily: "'Poppins', sans-serif",
    backgroundColor: '#1f2937', // slate-800
    borderRadius: '20px',
    boxShadow: '0 12px 35px rgba(0, 0, 0, 0.3)',
    marginLeft: isMobile ? '0' : '200px',
    transition: 'margin-left 0.3s ease',
    color: '#e5e7eb', // text-slate-200
  },

  title: {
    textAlign: 'center',
    fontSize: isMobile ? '1.8rem' : '2.4rem',
    marginBottom: '30px',
    fontWeight: '700',
    color: 'white',
    // background: 'linear-gradient(to right, #60a5fa, #34d399)', // blue-400 to green-400
    // WebkitBackgroundClip: 'text',
    // WebkitTextFillColor: 'transparent',
  },

  inputGroup: {
    display: 'flex',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: '15px',
    marginBottom: '40px',
  },

  input: {
    padding: '14px 18px',
    width: isMobile ? '100%' : '320px',
    borderRadius: '12px',
    border: '2px solid #4b5563', // slate-600
    fontSize: '16px',
    backgroundColor: '#374151', // slate-700
    color: '#f9fafb', // slate-50
    outline: 'none',
    boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.4)',
  },

  cardContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '25px',
  },

  card: {
    display: 'flex',
    flexDirection: isMobile ? 'column' : 'row',
    alignItems: isMobile ? 'stretch' : 'center',
    justifyContent: 'space-between',
    backgroundColor: '#111827', // slate-900
    borderRadius: '18px',
    padding: '20px',
    boxShadow: '0 12px 30px rgba(0, 0, 0, 0.6)',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    gap: '1rem',
    border: '1px solid #374151', // slate-700
  },

  cardLeft: {
    marginRight: isMobile ? '0' : '20px',
    textAlign: isMobile ? 'center' : 'left',
  },

  image: {
    width: '70px',
    height: '70px',
    objectFit: 'cover',
    borderRadius: '12px',
    border: '2px solid #4b5563', // slate-600
  },

  cardCenter: {
    flexGrow: 1,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    gap: '8px',
    paddingLeft: isMobile ? '0' : '15px',
  },

  nameRow: {
    fontSize: '18px',
    fontWeight: '700',
    color: '#f3f4f6', // slate-100
  },

  details: {
    fontSize: '15px',
    color: '#9ca3af', // slate-400
    display: 'flex',
    flexWrap: 'wrap',
    gap: '15px',
    lineHeight: '1.6',
  },

  cardRight: {
    display: 'flex',
    flexDirection: isMobile ? 'row' : 'column',
    justifyContent: isMobile ? 'center' : 'flex-start',
    alignItems: 'center',
    gap: '10px',
  },
};

  return (
    <>
      <Navbar />
      <div style={styles.page}>
        <h2 style={styles.title}>💊 Your Listed Medicines</h2>

        <div style={styles.inputGroup}>
          <input
            type="email"
            placeholder="Enter your email to fetch medicines"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={styles.input}
            readOnly
          />
        </div>

        <div style={styles.cardContainer}>
          {medicines.map((med) => (
            <div key={med._id} style={styles.card}>
              <div style={styles.cardLeft}>
                <img src={med.imageUrl} alt={med.medicine} style={styles.image} />
              </div>

              <div style={styles.cardCenter}>
                <div style={styles.nameRow}>{med.medicine}</div>
                <div style={styles.details}>
                  <span><strong>Qty:</strong> {med.qty}</span>
                  <span><strong>Pack:</strong> {med.packing}</span>
                  <span><strong>Expiry:</strong> {med.expiryDate?.split("T")[0]}</span>
                  <span><strong>Company:</strong> {med.company}</span>
                </div>
              </div>

              <div style={styles.cardRight}>
                <button
                  className='bg-blue-500 text-white hover:bg-white hover:text-blue-500 hover:border hover:border-blue-400 px-4 py-2 rounded transition'
                  onClick={() => handleEdit(med)}
                >
                  Edit
                </button>
                <button
                  className='bg-red-500 text-white hover:bg-white hover:text-red-500 hover:border hover:border-red-400 px-4 py-2 rounded transition'
                  onClick={() => handleDelete(med._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
