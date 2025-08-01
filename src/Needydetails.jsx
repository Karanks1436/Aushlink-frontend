import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from './Navbar';

export default function NeedyDetails() {
  const [formData, setFormData] = useState({
    email: '',
    contact: '',
    name: '',
    dob: '',
    gender: '',
    address: '',
    aadhaarFront: null,
    aadhaarRear: null,
  });

  const [preview, setPreview] = useState({ aadhaarFront: '', aadhaarRear: '' });
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');
  const [isRegistered, setIsRegistered] = useState(false); // NEW

  useEffect(() => {
    const storedEmail = localStorage.getItem('email');
    if (storedEmail) {
      setFormData((prev) => ({ ...prev, email: storedEmail }));
    }
  }, []);

  useEffect(() => {
    if (formData.email) {
      handleFind();
    }
  }, [formData.email]);

  const extractFromGemini = async (file, side) => {
    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64String = reader.result.replace(/^data:.+;base64,/, '');

      try {
        const response = await axios.post(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=AIzaSyBMBmIUqt8FRnWsa0vavEkYsexD0awwAEE`,
          {
            contents: [
              {
                parts: [
                  { text: 'Extract Aadhaar details (Name, DOB, Gender, Address) from this image:' },
                  {
                    inlineData: {
                      mimeType: file.type,
                      data: base64String,
                    },
                  },
                ],
              },
            ],
          }
        );

        const aiText = response.data.candidates?.[0]?.content?.parts?.[0]?.text || '';
        const cleanedText = aiText.replace(/\*\*/g, '').replace(/\r?\n|\r/g, ' ');

        const nameMatch = cleanedText.match(/Name\s*[:\-]?\s*(.+?)(?=(Date|Gender|Address|$))/i);
        const dobMatch = cleanedText.match(/Date of Birth\s*[:\-]?\s*([\d\/\-]+)/i);
        const genderMatch = cleanedText.match(/\b(MALE|FEMALE|OTHER)\b/i);
        const addressMatch = cleanedText.match(/Address\s*[:\-]?\s*(.+)/i);
        let parsedDob = formData.dob;

        if (dobMatch?.[1]) {
          const raw = dobMatch[1].replaceAll('/', '-').trim();
          const parts = raw.split('-').map(p => p.padStart(2, '0'));
          if (parts.length === 3) {
            if (parts[0].length === 4) {
              parsedDob = `${parts[2]}-${parts[1]}-${parts[0]}`;
            } else if (parts[2].length === 4) {
              parsedDob = `${parts[0]}-${parts[1]}-${parts[2]}`;
            }
          }
        }

        if (side === 'aadhaarFront') {
          setFormData((prev) => ({
            ...prev,
            name: nameMatch?.[1]?.trim() || prev.name,
            dob: parsedDob,
            gender:
              genderMatch?.[1]
                ? genderMatch[1].charAt(0).toUpperCase() + genderMatch[1].slice(1).toLowerCase()
                : prev.gender,
          }));
        } else if (side === 'aadhaarRear') {
          setFormData((prev) => ({
            ...prev,
            address: addressMatch?.[1]?.trim() || prev.address,
          }));
        }
      } catch (err) {
        console.error(`OCR extraction failed (${side}):`, err.message);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleImagePreview = (e, side) => {
    const file = e.target.files[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setFormData((prev) => ({ ...prev, [side]: file }));
    setPreview((prev) => ({ ...prev, [side]: url }));
    extractFromGemini(file, side);
  };

  const validate = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Name is required';
    if (!formData.email.includes('@')) tempErrors.email = 'Valid email required';
    if (!String(formData.contact).match(/^[0-9]{10}$/)) tempErrors.contact = '10-digit contact required';
    if (!formData.aadhaarFront && !preview.aadhaarFront) tempErrors.aadhaarFront = 'Aadhaar front image is required';
    if (!formData.aadhaarRear && !preview.aadhaarRear) tempErrors.aadhaarRear = 'Aadhaar rear image is required';
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const buildFormData = () => {
    const data = new FormData();
    for (const key in formData) {
      if (['aadhaarFront', 'aadhaarRear'].includes(key)) {
        if (formData[key] instanceof File) data.append(key, formData[key]);
      } else {
        if (formData[key]) data.append(key, formData[key]);
      }
    }
    return data;
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      const resp = await axios.post('https://aushlink-server.onrender.com/needy/needy-details', buildFormData(), {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      if (resp.data.status) {
        setSuccessMessage('✅ Record saved successfully.');
        setErrors({});
        setIsRegistered(true); // ✅ show Navbar now
      } else {
        setErrors({ email: resp.data.msg });
      }
    } catch (err) {
      alert('Save Error: ' + err.message);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      const resp = await axios.post('https://aushlink-server.onrender.com/needy/update', buildFormData(), {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      if (resp.data.status || resp.data.msg) {
        setSuccessMessage('✅ Record updated successfully.');
        setErrors({});
        setIsRegistered(true); // make sure navbar remains
      } else {
        alert(resp.data.msg || 'Update failed');
      }
    } catch (err) {
      alert('Update error: ' + err.message);
    }
  };

  const handleFind = async () => {
    try {
      const resp = await axios.get(`https://aushlink-server.onrender.com/needy/findneedy?email=${formData.email}`);
      if (resp.data.status) {
        const needy = resp.data.obj;
        setFormData({
          ...needy,
          aadhaarFront: null,
          aadhaarRear: null,
        });
        setPreview({
          aadhaarFront: needy.aadhaarFront || '',
          aadhaarRear: needy.aadhaarRear || '',
        });
        setIsRegistered(true); // ✅ Already exists, show Navbar immediately
        setErrors({});
      } else {
        setIsRegistered(false); // first time registration
      }
    } catch (err) {
      alert('Find error: ' + err.message);
    }
  };

  return (
    <>
      {isRegistered && <Navbar />} {/* ✅ Conditional Navbar */}
      <div style={styles.container}>
        {!isRegistered && <h2>Must verify the details to continue</h2>}
        <h2 style={styles.title}>🧍‍♂️ Needy Profile Registration</h2>

        {successMessage && <p style={{ color: 'green', textAlign: 'center' }}>{successMessage}</p>}
        {Object.keys(errors).length > 0 && (
          <ul style={{ color: 'red', textAlign: 'left', marginTop: 10 }}>
            {Object.values(errors).map((err, idx) => (
              <li key={idx}>{err}</li>
            ))}
          </ul>
        )}

        <div style={styles.inputGroup}>
          <input
            placeholder="Email ID"
            style={styles.input}
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            readOnly
          />
        </div>

        <input
          placeholder="Contact Number"
          style={styles.input}
          value={formData.contact}
          maxLength={10}
          onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
        />

        <div style={styles.cardContainer}>
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>📄 Aadhaar Front</h3>
            <input type="file" style={styles.fileInput} onChange={(e) => handleImagePreview(e, 'aadhaarFront')} />
            {preview.aadhaarFront && <img src={preview.aadhaarFront} alt="Aadhaar Front" style={styles.image} />}
            <input
              placeholder="Name"
              style={styles.input}
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              readOnly
              className="my-1"
            />
            <input
              type="text"
              placeholder="DOB (dd-mm-yyyy)"
              style={styles.input}
              value={formData.dob}
              onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
              readOnly
              className="my-1"
            />

            <select
              style={styles.input}
              value={formData.gender}
              onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
              disabled
              className="my-1"
            >
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div style={styles.card}>
            <h3 style={styles.cardTitle}>🏠 Aadhaar Back</h3>
            <input type="file" style={styles.fileInput} onChange={(e) => handleImagePreview(e, 'aadhaarRear')} />
            {preview.aadhaarRear && <img src={preview.aadhaarRear} alt="Aadhaar Back" style={styles.image} />}
            <textarea
              placeholder="Address"
              style={{ ...styles.input, height: '80px', width: '300px', resize: 'none' }}
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              readOnly
            />
          </div>
        </div>

        <div style={styles.buttonGroup}>
          <button onClick={handleSave} className="bg-black text-white p-5 rounded-2xl font-bold hover:bg-white hover:border-2 hover:border-black hover:text-black">
            🚀 Send to Server
          </button>
          <button onClick={handleUpdate} className="bg-black text-white p-5 rounded-2xl font-bold hover:bg-white hover:border-2 hover:border-black hover:text-black">
            ✏️ Modify
          </button>
        </div>
      </div>
    </>
  );
}

const styles = {
  container: {
    maxWidth: '80%',
    margin: '50px auto',
    padding: '40px',
    background: 'rgba(30, 41, 59, 0.8)',
    borderRadius: '24px',
    boxShadow: '0 20px 50px rgba(0, 0, 0, 0.4)',
    fontFamily: `'Poppins', sans-serif`,
    transition: 'all 0.3s ease-in-out',
    color: '#f1f5f9',
    backdropFilter: 'blur(10px)',
    WebkitBackdropFilter: 'blur(10px)',
  },
  title: {
    textAlign: 'center',
    color: '#f8fafc',
    fontSize: '32px',
    fontWeight: '700',
    marginBottom: '30px',
  },
  inputGroup: {
    display: 'flex',
    gap: '15px',
    marginBottom: '20px',
    flexWrap: 'wrap',
  },
  input: {
    flex: 1,
    padding: '14px 18px',
    fontSize: '16px',
    borderRadius: '10px',
    border: '1px solid #475569',
    backgroundColor: '#1e293b',
    color: '#f8fafc',
    transition: 'border 0.2s',
    outline: 'none',
  },
  fileInput: {
    marginBottom: '15px',
    fontSize: '15px',
    width: '100%',
    color: '#cbd5e1',
  },
  cardContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '25px',
    marginTop: '30px',
    justifyContent: 'center',
  },
  card: {
    backgroundColor: 'rgba(15, 23, 42, 0.8)',
    borderRadius: '20px',
    boxShadow: '0 10px 25px rgba(0,0,0,0.4)',
    padding: '25px',
    flex: '1 1 300px',
    maxWidth: '350px',
    color: '#e2e8f0',
    transition: 'transform 0.2s ease',
    backdropFilter: 'blur(10px)',
    WebkitBackdropFilter: 'blur(10px)',
  },
  cardTitle: {
    marginBottom: '12px',
    fontSize: '18px',
    fontWeight: '600',
    color: '#f1f5f9',
  },
  image: {
    width: '100%',
    objectFit: 'cover',
    borderRadius: '20px',
    marginBottom: '15px',
    border: '1px solid #334155',
  },
  buttonGroup: {
    display: 'flex',
    justifyContent: 'center',
    gap: '20px',
    marginTop: '30px',
    flexWrap: 'wrap',
  },
};
