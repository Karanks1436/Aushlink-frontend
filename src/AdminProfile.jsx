import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from './Navbar';

const AdminProfile = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
  });

  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedEmail = localStorage.getItem('email');
    const storedUserType = localStorage.getItem('userType');

    if (storedUserType === 'admin') {
      setIsAdmin(true);
      if (storedEmail) {
        setFormData((prev) => ({ ...prev, email: storedEmail }));
      }
    }
    setLoading(false);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.password) {
      newErrors.password = 'Please enter a new password to update.';
    } else {
      if (formData.password.length < 6) {
        newErrors.password = 'Password must be at least 6 characters';
      }
      if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match';
      }
    }
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSuccessMessage('');
      return;
    }

    try {
      const response = await axios.post('https://aushlink-server.onrender.com/signup/updateuser', {
        email: formData.email,
        password: formData.password,
      });

      if (response.data.status) {
        setSuccessMessage(response.data.msg || 'Password updated successfully!');
        setErrors({});
        setFormData((prev) => ({
          ...prev,
          password: '',
          confirmPassword: '',
        }));
      } else {
        setErrors({ form: response.data.msg || 'Password update failed' });
        setSuccessMessage('');
      }
    } catch {
      setErrors({ form: 'Failed to update password. Please try again.' });
      setSuccessMessage('');
    }
  };

  if (loading) return <p style={{ color: 'white', textAlign: 'center' }}>Loading...</p>;
  if (!isAdmin) return <p style={{ color: 'red', textAlign: 'center' }}>Access Denied. Admins only.</p>;

  return (
    <div style={styles.page}>
      <style>{`
        input::placeholder {
          color: #999;
        }
        button:hover {
          background-color: #3655c3;
        }
      `}</style>

<Navbar/>
      <div style={styles.contentWrapper}>
        {/* Left Panel */}
        <div style={styles.leftPanel}>
          <p style={styles.description}>
            System for earth observations, data access,<br />
            processing & analysis for land monitoring.
          </p>
          <div style={styles.feature}><span style={styles.icon}>🌐</span> PROCESS GEO DATA<br /><span style={styles.subText}>Fast and easy processing of geo data</span></div>
          <div style={styles.feature}><span style={styles.icon}>📁</span> BROWSE YOUR DATA<br /><span style={styles.subText}>Preview and download your products</span></div>
          <div style={styles.feature}><span style={styles.icon}>🔧</span> EXTENSIBLE WITH APPS<br /><span style={styles.subText}>Extend the features in AushLink with<br />custom data processing applications</span></div>
          <div style={styles.feature}><span style={styles.icon}>⌨️</span> TERMINAL<br /><span style={styles.subText}>Powerful command-line tools for data<br />processing</span></div>
        </div>

        {/* Right Panel */}
        <form style={styles.rightPanel} onSubmit={handleSubmit}>
          <div style={styles.header}>
            <h1 style={styles.title}>AushLink</h1>
            
          </div>

          {errors.form && <p style={styles.error}>{errors.form}</p>}
          {successMessage && <p style={styles.success}>{successMessage}</p>}

          <label style={styles.label}>USERNAME</label>
          <input type="text" name="email" value={formData.email} disabled style={styles.input} />

          <label style={styles.label}>PASSWORD</label>
          <input type="password" name="password" value={formData.password} onChange={handleChange} style={styles.input} />
          {errors.password && <p style={styles.error}>{errors.password}</p>}

          <label style={styles.label}>CONFIRM PASSWORD</label>
          <input type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} style={styles.input} />
          {errors.confirmPassword && <p style={styles.error}>{errors.confirmPassword}</p>}

          <button type="submit" style={styles.button}>✔ Set password</button>
          <p style={styles.privacy}>Privacy policy</p>
        </form>
      </div>
    </div>
  );
};

const styles = {
  page: {
    backgroundColor: '#000',
    backgroundImage: 'url("https://wallpapercat.com/w/full/5/c/0/2117697-3840x2160-desktop-4k-dark-wallpaper.jpg")',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    minHeight: '100vh',
    fontFamily: 'Segoe UI, sans-serif',
    color: '#fff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  contentWrapper: {
    display: 'flex',
    padding: '40px',
    width: '100%',
    maxWidth: '1200px',
    justifyContent: 'space-between',
  },
  leftPanel: {
    flex: 1,
    paddingRight: '60px',
  },
  description: {
    fontSize: '1.1rem',
    lineHeight: '1.6',
    marginBottom: '30px',
    fontWeight: 300,
  },
  feature: {
    marginBottom: '25px',
    fontSize: '1rem',
    lineHeight: '1.4',
  },
  icon: {
    fontSize: '1.3rem',
    marginRight: '10px',
  },
  subText: {
    display: 'block',
    color: '#ccc',
    fontSize: '0.95rem',
    marginLeft: '32px',
    marginTop: '4px',
  },
  rightPanel: {
    width: '350px',
    backgroundColor: 'rgba(0,0,0,0.65)',
    padding: '30px 25px',
    border: '1px solid #666',
    borderRadius: '8px',
    boxShadow: '0 0 15px rgba(0,0,0,0.5)',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: '20px',
  },
  title: {
    fontSize: '28px',
    fontWeight: 300,
    margin: 0,
  },
  langToggle: {
    display: 'flex',
    gap: '10px',
    fontSize: '0.9rem',
  },
  activeLang: {
    backgroundColor: '#665544',
    padding: '2px 6px',
    borderRadius: '4px',
    color: '#fff',
  },
  lang: {
    color: '#bbb',
    cursor: 'pointer',
  },
  label: {
    fontSize: '0.8rem',
    margin: '10px 0 4px',
    display: 'block',
    letterSpacing: '1px',
  },
  input: {
    width: '100%',
    padding: '8px',
    backgroundColor: '#222',
    color: '#fff',
    border: '1px solid #444',
    borderRadius: '4px',
    marginBottom: '10px',
  },
  button: {
    width: '100%',
    padding: '10px',
    backgroundColor: '#446df6',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    fontWeight: 'bold',
    cursor: 'pointer',
    marginTop: '10px',
  },
  privacy: {
    fontSize: '0.8rem',
    textAlign: 'center',
    marginTop: '20px',
    color: '#aaa',
  },
  error: {
    color: '#ff6b6b',
    fontSize: '13px',
    marginBottom: '8px',
  },
  success: {
    color: '#32cd32',
    fontSize: '14px',
    textAlign: 'center',
    marginBottom: '10px',
  },
};

export default AdminProfile;
