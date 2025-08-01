import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from './Navbar';
import { useNavigate } from 'react-router-dom';

export default function EquipmentList() {
  const [email, setEmail] = useState('');
  const [equipments, setEquipments] = useState([]);
  const navigate = useNavigate();

  const fetchEquipmentsByEmail = async (emailToFetch) => {
    try {
      const response = await axios.get(`https://aushlink-server.onrender.com/equipment/find?email=${emailToFetch}`);
      if (response.data && Array.isArray(response.data)) {
        setEquipments(response.data);
      } else {
        alert("No equipments found for this email.");
      }
    } catch (err) {
      console.error(err);
      alert("Failed to fetch equipments");
    }
  };

  const handleEdit = (equipment) => {
    navigate('/donor-availequipment', { state: { equipment } });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this equipment?")) return;
    try {
      await axios.delete(`https://aushlink-server.onrender.com/equipment/delete/${id}`);
      alert("Deleted successfully");
      setEquipments(prev => prev.filter(e => e._id !== id));
    } catch (err) {
      console.error(err);
      alert("Delete failed");
    }
  };

  useEffect(() => {
    const storedEmail = localStorage.getItem('email');
    if (storedEmail) {
      setEmail(storedEmail);
      fetchEquipmentsByEmail(storedEmail);
    }
  }, []);

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 text-white px-4 py-10">
        <div className="max-w-5xl mx-auto bg-black/30 backdrop-blur-lg border border-white/10 rounded-3xl shadow-2xl px-8 py-10">
          <h2 className="text-4xl font-extrabold text-center bg-gradient-to-r from-cyan-400 to-blue-500 text-transparent bg-clip-text mb-10">
            Your Listed Equipments
          </h2>

          <div className="flex justify-center mb-10">
            <input
              type="email"
              value={email}
              readOnly
              className="w-[320px] px-5 py-3 rounded-2xl bg-gray-800/80 text-white text-lg border border-gray-600 shadow-inner focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />
          </div>

          <div className="flex flex-col gap-6">
            {equipments.map((med) => (
              <div
                key={med._id}
                className="flex flex-col md:flex-row items-center justify-between bg-white/5 border border-white/10 rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 backdrop-blur-sm"
              >
                <div className="mb-4 md:mb-0">
                  <img
                    src={med.imageUrl}
                    alt={med.equipment}
                    className="w-20 h-20 rounded-xl border border-gray-700 object-cover shadow-md"
                  />
                </div>

                <div className="flex-1 md:px-6 text-center md:text-left">
                  <div className="text-xl font-semibold text-white">{med.equipment}</div>
                  {/* Additional info can go here */}
                </div>

                <div className="flex gap-3 mt-4 md:mt-0">
                  <button
                    onClick={() => handleEdit(med)}
                    className="px-4 py-2 rounded-lg bg-gradient-to-tr from-blue-600 to-cyan-500 text-white font-semibold shadow-md hover:scale-105 hover:shadow-lg transition-all"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(med._id)}
                    className="px-4 py-2 rounded-lg bg-gradient-to-tr from-red-600 to-pink-500 text-white font-semibold shadow-md hover:scale-105 hover:shadow-lg transition-all"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>

          {equipments.length === 0 && (
            <p className="text-center text-gray-400 mt-10">No equipment listed yet.</p>
          )}
        </div>
      </div>
    </>
  );
}
