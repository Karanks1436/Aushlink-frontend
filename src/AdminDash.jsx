import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useMediaQuery } from 'react-responsive';
import Navbar from './Navbar';

export default function AdminDashTable() {
  const [users, setUsers] = useState([]);
  const [filterEmail, setFilterEmail] = useState('');
  const [filterUserType, setFilterUserType] = useState('all');
  const [hoveredBtn, setHoveredBtn] = useState(null);
  const [hoveredRow, setHoveredRow] = useState(null);

  const isMobile = useMediaQuery({ query: '(max-width: 600px)' });

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = () => {
    axios
      .get('https://aushlink-server.onrender.com/admin/users')
      .then((res) => setUsers(res.data.users || []))
      .catch(console.error);
  };

  const toggleStatus = async (id) => {
    try {
      await axios.patch(`https://aushlink-server.onrender.com/admin/users/${id}/status`);
      setUsers((u) =>
        u.map((x) => (x._id === id ? { ...x, status: x.status === 1 ? 0 : 1 } : x))
      );
    } catch (e) {
      console.error(e);
    }
  };

 const removeUser = async (id) => {
  const confirmDelete = window.confirm(
    '⚠️ Are you sure you want to permanently remove this user? This action cannot be undone.'
  );

  if (!confirmDelete) return;

  try {
    const response = await axios.delete(`https://aushlink-server.onrender.com/admin/users/${id}`);

    if (response.data.status) {
      // Optional: you could add a toast or alert here
      setUsers((prevUsers) => prevUsers.filter((user) => user._id !== id));
    } else {
      console.warn('Server responded with failure:', response.data.msg);
    }
  } catch (error) {
    console.error('❌ Error removing user:', error.message);
    // Optional: show user-facing error here
  }
};


  const filteredUsers = users.filter((u) => {
    const emailMatch = u.email.toLowerCase().includes(filterEmail.toLowerCase());
    const userTypeMatch = filterUserType === 'all' || u.userType === filterUserType;
    return emailMatch && userTypeMatch;
  });

  const userTypes = Array.from(new Set(users.map((u) => u.userType))).sort();

  const styles = {
    container: {
      minHeight: '100vh',
      fontFamily: '"Inter", "Segoe UI", sans-serif',
      padding: '2rem',
      marginLeft: isMobile ? '0' : '200px',
      transition: 'margin 0.3s ease',
      backgroundImage:
        "url('https://e0.pxfuel.com/wallpapers/255/397/desktop-wallpaper-medical-black-medical.jpg')",
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
      backgroundColor: 'rgba(0, 0, 0, 0.65)',
      backgroundBlendMode: 'darken',
      color: '#f3f4f6',
    },
    controls: {
      display: 'flex',
      gap: '1rem',
      marginBottom: '2rem',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      color: '#f3f4f6',
    },
    input: {
      padding: '10px 16px',
      fontSize: '1rem',
      borderRadius: 10,
      border: '1px solid #374151',
      backgroundColor: '#1f2937',
      color: '#f9fafb',
      flex: '1 1 300px',
    },
    select: {
      padding: '10px 16px',
      fontSize: '1rem',
      borderRadius: 10,
      border: '1px solid #374151',
      backgroundColor: '#1f2937',
      color: '#f9fafb',
      minWidth: 180,
    },
    headerRow: {
      display: 'flex',
      alignItems: 'center',
      padding: '16px 24px',
      backgroundColor: 'rgba(31, 41, 55, 0.85)',
      borderRadius: '12px',
      marginBottom: '14px',
      fontWeight: 600,
      color: '#e5e7eb',
      fontSize: 13,
      flexWrap: isMobile ? 'wrap' : 'nowrap',
    },
    headerCell: {
      flex: 1,
      textTransform: 'uppercase',
      letterSpacing: 0.4,
      marginBottom: isMobile ? 6 : 0,
    },
    tableRow: {
      display: 'flex',
      alignItems: 'center',
      padding: '18px 24px',
      backgroundColor: 'rgba(31, 41, 55, 0.8)',
      borderRadius: '12px',
      marginBottom: '12px',
      transition: 'all 0.25s ease',
      flexWrap: isMobile ? 'wrap' : 'nowrap',
      gap: isMobile ? 6 : 0,
      cursor: 'pointer',
    },
    cell: {
      flex: 1,
      marginBottom: isMobile ? 6 : 0,
      color: '#f9fafb',
    },
    labelMobile: {
      fontWeight: 600,
      fontSize: 12,
      color: '#9ca3af',
      marginBottom: 2,
    },
    email: {
      fontSize: '0.97rem',
      fontWeight: 600,
      wordBreak: 'break-word',
      color: '#e5e7eb',
    },
    badge: {
      padding: '6px 14px',
      borderRadius: 16,
      fontSize: '0.8rem',
      fontWeight: 600,
      textTransform: 'capitalize',
      display: 'inline-block',
      minWidth: 70,
      textAlign: 'center',
    },
    badgeActive: {
      backgroundColor: '#064e3b',
      color: '#34d399',
    },
    badgeBlocked: {
      backgroundColor: '#7f1d1d',
      color: '#f87171',
    },
    actionBtn: {
      cursor: 'pointer',
      padding: '6px 12px',
      fontSize: '0.85rem',
      fontWeight: 500,
      color: '#f9fafb',
      backgroundColor: '#1f2937',
      border: '1px solid #3b82f6',
      borderRadius: 6,
      marginLeft: 6,
    },
    actionBtnHover: {
      backgroundColor: '#2563eb',
      color: '#e0f2fe',
    },
    noUsers: {
      textAlign: 'center',
      marginTop: 60,
      color: '#9ca3af',
    },
  };

  return (
    <>
      <Navbar />
      <div style={styles.container}>
        {/* Search & Filter */}
        <div style={styles.controls}>
          <input
            type="text"
            placeholder="Search by email..."
            value={filterEmail}
            onChange={(e) => setFilterEmail(e.target.value)}
            style={styles.input}
          />
          <select
            value={filterUserType}
            onChange={(e) => setFilterUserType(e.target.value)}
            style={styles.select}
          >
            <option value="all">All User Types</option>
            {userTypes.map((type) => (
              <option key={type} value={type}>
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </option>
            ))}
          </select>
        </div>

        {/* Table Header */}
        <div style={styles.headerRow}>
          <div style={{ ...styles.headerCell, flex: isMobile ? '100%' : 2 }}>User</div>
          <div style={styles.headerCell}>Role</div>
          {!isMobile && <div style={styles.headerCell}>Contact</div>}
          <div style={styles.headerCell}>Status</div>
          <div style={{ ...styles.headerCell, flex: 1, textAlign: 'right' }}>Actions</div>
        </div>

        {/* Table Rows */}
        {filteredUsers.length ? (
          filteredUsers.map((u) => (
            <div
              key={u._id}
              style={{
                ...styles.tableRow,
                ...(hoveredRow === u._id && {
                  transform: 'translateY(-6px)',
                  boxShadow: '0 10px 20px rgba(0,0,0,0.15)',
                  backgroundColor: '#fff',
                }),
              }}
              onMouseEnter={() => setHoveredRow(u._id)}
              onMouseLeave={() => setHoveredRow(null)}
            >
              <div style={{ ...styles.cell, flex: isMobile ? '100%' : 2 }}>
                {isMobile ? (
                  <>
                    <span style={styles.labelMobile}>Email:</span>
                    <p style={styles.email}>{u.email}</p>
                    <span style={{ fontSize: '0.85rem', color: '#374151', fontStyle: 'italic' }}>
                      {u.userType}
                    </span>
                  </>
                ) : (
                  <p style={styles.email}>{u.email}</p>
                )}
              </div>

              {!isMobile && <div style={styles.cell}>{u.userType}</div>}
              {!isMobile && <div style={styles.cell}>{u.contact}</div>}

              <div style={styles.cell}>
                <span
                  style={{
                    ...styles.badge,
                    ...(u.status === 1 ? styles.badgeActive : styles.badgeBlocked),
                  }}
                >
                  {u.status === 1 ? 'active' : 'blocked'}
                </span>
              </div>

              <div style={{ ...styles.cell, textAlign: 'right' }}>
                {u.userType !== 'admin' && (
                  <>
                    <button
                      style={{
                        ...styles.actionBtn,
                        ...(hoveredBtn === `status-${u._id}` ? styles.actionBtnHover : {}),
                      }}
                      onMouseEnter={() => setHoveredBtn(`status-${u._id}`)}
                      onMouseLeave={() => setHoveredBtn(null)}
                      onClick={() => toggleStatus(u._id)}
                    >
                      {u.status === 1 ? 'Block' : 'Resume'}
                    </button>
                    <button
                      style={{
                        ...styles.actionBtn,
                        backgroundColor: '#7f1d1d',
                        borderColor: '#dc2626',
                        ...(hoveredBtn === `remove-${u._id}` ? styles.actionBtnHover : {}),
                      }}
                      onMouseEnter={() => setHoveredBtn(`remove-${u._id}`)}
                      onMouseLeave={() => setHoveredBtn(null)}
                      onClick={() => removeUser(u._id)}
                    >
                      Remove
                    </button>
                  </>
                )}
              </div>
            </div>
          ))
        ) : (
          <p style={styles.noUsers}>No users found.</p>
        )}
      </div>
    </>
  );
}
