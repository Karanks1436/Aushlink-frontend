import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import "./Availmedicine.css";

const Availmedicine = () => {
  const [formData, setFormData] = useState({
    email: "",
    medicine: "",
    company: "",
    expiryDate: "",
    packing: "",
    qty: "",
    otherInfo: "",
  });

  const [errors, setErrors] = useState({});
  const [editingId, setEditingId] = useState(null);
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);

  const location = useLocation();
  const medicine = location.state?.medicine;

  useEffect(() => {
    const storedEmail = localStorage.getItem("email");
  if (storedEmail) {
    setFormData((prev) => ({ ...prev, email: storedEmail }));
  }
    if (medicine) {
      setFormData({
        email: medicine.email || "",
        medicine: medicine.medicine || "",
        company: medicine.company || "",
        expiryDate: medicine.expiryDate?.split("T")[0] || "",
        packing: medicine.packing || "",
        qty: medicine.qty || "",
        otherInfo: medicine.otherInfo || "",
      });
      setEditingId(medicine._id);
      if (medicine.imageUrl) setPreview(medicine.imageUrl); 
    }
  }, [medicine]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const validate = () => {
    const today = new Date().toISOString().split("T")[0];
    let temp = {};

    temp.email = /\S+@\S+\.\S+/.test(formData.email) ? "" : "Valid email required.";
    temp.medicine = formData.medicine ? "" : "Required.";
    temp.company = formData.company ? "" : "Required.";
    temp.expiryDate =
      formData.expiryDate && formData.expiryDate >= today
        ? ""
        : "Expiry date must be today or in the future.";
    temp.packing = formData.packing ? "" : "Select a packing.";
    temp.qty = formData.qty > 0 ? "" : "Enter quantity.";

    setErrors(temp);
    return Object.values(temp).every((x) => x === "");
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (type) => {
    if (!validate()) return;

    try {
      const form = new FormData();
      Object.entries(formData).forEach(([key, value]) => form.append(key, value));
      if (image) form.append("image", image);

      let response;
      if (type === "update" && editingId) {
        response = await axios.put(
          `https://aushlink-server.onrender.com/medicine/update-medicine/${editingId}`,
          form,
          { headers: { "Content-Type": "multipart/form-data" } }
        );
      } else {
        response = await axios.post(
          "https://aushlink-server.onrender.com/medicine/upload-medicine",
          form,
          { headers: { "Content-Type": "multipart/form-data" } }
        );
      }

      if (response.data.status) {
        alert(`${type === "update" ? "Updated" : "Published"} successfully!`);
        setFormData({
          email: "",
          medicine: "",
          company: "",
          expiryDate: "",
          packing: "",
          qty: "",
          otherInfo: "",
        });
        setImage(null);
        setPreview(null);
        setEditingId(null);
        setErrors({});
      } else {
        alert("Failed to submit");
      }
    } catch (error) {
      alert("Server error: " + error.message);
    }
  };

  return (
    <>
      <Navbar />
      <motion.div
        className="form-wrapper stunning-form"
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <motion.h2 layoutId="form-title" className="form-title">
          💊 Medicine Donation Form
        </motion.h2>

        <div className="form-group">
          <label>Email Id</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="example@mail.com"
            readOnly
          />
          {errors.email && <span className="error">{errors.email}</span>}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Medicine</label>
            <input
              type="text"
              name="medicine"
              value={formData.medicine}
              onChange={handleChange}
              placeholder="Paracetamol"
            />
            {errors.medicine && <span className="error">{errors.medicine}</span>}
          </div>

          <div className="form-group">
            <label>Company</label>
            <input
              type="text"
              name="company"
              value={formData.company}
              onChange={handleChange}
              placeholder="ABC Pharma"
            />
            {errors.company && <span className="error">{errors.company}</span>}
          </div>

          <div className="form-group">
            <label>Expiry Date</label>
            <input
              type="date"
              name="expiryDate"
              value={formData.expiryDate}
              onChange={handleChange}
              min={new Date().toISOString().split("T")[0]}
            />
            {errors.expiryDate && <span className="error">{errors.expiryDate}</span>}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Packing</label>
            <select name="packing" value={formData.packing} onChange={handleChange}>
              <option value="">Select</option>
              <option value="Blister">Blister</option>
              <option value="Bottle">Bottle</option>
              <option value="Strip">Strip</option>
              <option value="Sachet">Sachet</option>
              <option value="Box">Box</option>
            </select>
            {errors.packing && <span className="error">{errors.packing}</span>}
          </div>

          <div className="form-group">
            <label>Qty</label>
            <input
              type="number"
              name="qty"
              value={formData.qty}
              onChange={handleChange}
              placeholder="e.g., 10"
            />
            {errors.qty && <span className="error">{errors.qty}</span>}
          </div>
        </div>

        <div className="form-group">
          <label>Other Info</label>
          <textarea
            name="otherInfo"
            value={formData.otherInfo}
            onChange={handleChange}
            placeholder="Any additional notes..."
          />
        </div>

        <div className="form-group">
          <label>Medicine Image</label>
          <input type="file" accept="image/*" onChange={handleImageChange} />
          {preview && (
            <img
              src={preview}
              alt="Preview"
              style={{ height: "100px",width:"300px", marginTop: "10px", borderRadius: "8px" }}
            />
          )}
        </div>

        <motion.div className="button-row">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn public"
            onClick={() => handleSubmit("public")}
          >
            🚀 Avail To Public
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn update"
            onClick={() => handleSubmit("update")}
          >
            🔄 Update
          </motion.button>
        </motion.div>
      </motion.div>
    </>
  );
};

export default Availmedicine;
