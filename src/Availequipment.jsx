import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import "./Availmedicine.css";
import { FaWheelchair } from "react-icons/fa";

const Availequipment = () => {
  const [formData, setFormData] = useState({
    email: "",
    equipment: "",
    customEquipment: "",
    condition: "",
    otherInfo: "",
  });

  const [errors, setErrors] = useState({});
  const [editingId, setEditingId] = useState(null);
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);

  const location = useLocation();
  const equipment = location.state?.equipment;

  useEffect(() => {
    const storedEmail = localStorage.getItem("email");
    if (storedEmail) {
      setFormData((prev) => ({ ...prev, email: storedEmail }));
    }
    if (equipment) {
      setFormData({
        email: equipment.email || "",
        equipment: equipment.equipment === "Other" ? "Other" : equipment.equipment || "",
        customEquipment: equipment.equipment === "Other" ? equipment.customEquipment || "" : "",
        condition: equipment.condition || "",
        otherInfo: equipment.otherInfo || "",
      });
      setEditingId(equipment._id);
      if (equipment.imageUrl) setPreview(equipment.imageUrl);
    }
  }, [equipment]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const validate = () => {
    let temp = {};
    temp.email = /\S+@\S+\.\S+/.test(formData.email) ? "" : "Valid email required.";
    temp.equipment = formData.equipment ? "" : "Required.";
    if (formData.equipment === "Other" && !formData.customEquipment) {
      temp.customEquipment = "Please specify the equipment name.";
    }
    temp.condition = formData.condition ? "" : "Required.";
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
      const finalEquipment = formData.equipment === "Other" ? formData.customEquipment : formData.equipment;
      form.append("email", formData.email);
      form.append("equipment", finalEquipment);
      form.append("condition", formData.condition);
      form.append("otherInfo", formData.otherInfo);
      if (image) form.append("image", image);

      let response;
      if (type === "update" && editingId) {
        response = await axios.put(
          `https://aushlink-server.onrender.com/equipment/update-equipment/${editingId}`,
          form,
          { headers: { "Content-Type": "multipart/form-data" } }
        );
      } else {
        response = await axios.post(
          "https://aushlink-server.onrender.com/equipment/upload-equipment",
          form,
          { headers: { "Content-Type": "multipart/form-data" } }
        );
      }

      if (response.data.status) {
        alert(`${type === "update" ? "Updated" : "Published"} successfully!`);
        setFormData({
          email: localStorage.getItem("email") || "",
          equipment: "",
          customEquipment: "",
          condition: "",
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
        <motion.h2 layoutId="form-title" className="form-title" style={{display: 'flex',alignItems: 'center',justifyContent: 'center',fontSize: '2.5rem',fontWeight: '700',color: '#1a202c',background: 'linear-gradient(to right, #007cf0, #00dfd8)',WebkitBackgroundClip: 'text',WebkitTextFillColor: 'transparent',marginBottom: '30px',gap: '16px'}}> 
          <FaWheelchair style={{ fontSize: '2.7rem',color:'#1E90FF' }}/> Equipment Donation Form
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
            <label>Equipment</label>
            <select
              name="equipment"
              value={formData.equipment}
              onChange={handleChange}
            >
              <option value="">Select Equipment</option>
              <option value="Wheelchair">Wheelchair</option>
              <option value="Crutches">Crutches</option>
              <option value="Walker">Walker</option>
              <option value="Oxygen Cylinder">Oxygen Cylinder</option>
              <option value="Other">Other</option>
            </select>
            {errors.equipment && <span className="error">{errors.equipment}</span>}
          </div>

          {formData.equipment === "Other" && (
            <div className="form-group">
              <label>Specify Equipment</label>
              <input
                type="text"
                name="customEquipment"
                value={formData.customEquipment}
                onChange={handleChange}
                placeholder="Custom Equipment Name"
              />
              {errors.customEquipment && (
                <span className="error">{errors.customEquipment}</span>
              )}
            </div>
          )}

          <div className="form-group">
            <label>Condition</label>
            <select
              name="condition"
              value={formData.condition}
              onChange={handleChange}
            >
              <option value="">Select Condition</option>
              <option value="New">New</option>
              <option value="Good">Good</option>
              <option value="Used">Used</option>
              <option value="Needs Repair">Needs Repair</option>
            </select>
            {errors.condition && <span className="error">{errors.condition}</span>}
          </div>
        </div>

        <div className="form-group">
          <label>Equipment Image</label>
          <input type="file" accept="image/*" onChange={handleImageChange} />
          {preview && (
            <img
              src={preview}
              alt="Preview"
              style={{ height: "100px", width: "300px", marginTop: "10px", borderRadius: "8px" }}
            />
          )}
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

export default Availequipment;












// import React, { useState, useEffect } from "react";
// import { motion } from "framer-motion";
// import axios from "axios";
// import { useLocation } from "react-router-dom";
// import Navbar from "./Navbar";
// import "./Availmedicine.css";
// import { FaWheelchair } from "react-icons/fa";

// const Availequipment = () => {
//   const [formData, setFormData] = useState({
//     email: "",
//     equipment: "",
//     condition: "",
//     otherInfo: "",
//   });

//   const [errors, setErrors] = useState({});
//   const [editingId, setEditingId] = useState(null);
//   const [image, setImage] = useState(null);
//   const [preview, setPreview] = useState(null);

//   const location = useLocation();
//   const equipment = location.state?.equipment;

//   useEffect(() => {
//     const storedEmail = localStorage.getItem("email");
//   if (storedEmail) {
//     setFormData((prev) => ({ ...prev, email: storedEmail }));
//   }
//     if (equipment) {
//       setFormData({
//         email: equipment.email || "",
//         equipment: equipment.equipment || "",
//         condition: equipment.condition || "",
//         otherInfo: equipment.otherInfo || "",
//       });
//       setEditingId(equipment._id);
//       if (equipment.imageUrl) setPreview(equipment.imageUrl); 
//     }
//   }, [equipment]);

//   const handleImageChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       setImage(file);
//       setPreview(URL.createObjectURL(file));
//     }
//   };

//   const validate = () => {
//     const today = new Date().toISOString().split("T")[0];
//     let temp = {};

//     temp.email = /\S+@\S+\.\S+/.test(formData.email) ? "" : "Valid email required.";
//     temp.equipment = formData.equipment ? "" : "Required.";
//     temp.condition = formData.condition ? "" : "Required.";

//     setErrors(temp);
//     return Object.values(temp).every((x) => x === "");
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({ ...formData, [name]: value });
//   };

//   const handleSubmit = async (type) => {
//     if (!validate()) return;

//     try {
//       const form = new FormData();
//       Object.entries(formData).forEach(([key, value]) => form.append(key, value));
//       if (image) form.append("image", image);

//       let response;
//       if (type === "update" && editingId) {
//         response = await axios.put(
//           `https://aushlink-server.onrender.com/equipment/update-equipment/${editingId}`,
//           form,
//           { headers: { "Content-Type": "multipart/form-data" } }
//         );
//       } else {
//         response = await axios.post(
//           "https://aushlink-server.onrender.com/equipment/upload-equipment",
//           form,
//           { headers: { "Content-Type": "multipart/form-data" } }
//         );
//       }

//       if (response.data.status) {
//         alert(`${type === "update" ? "Updated" : "Published"} successfully!`);
//         setFormData({
//           email: "",
//           equipment: "",
//           condition: "",
//           otherInfo: "",
//         });
//         setImage(null);
//         setPreview(null);
//         setEditingId(null);
//         setErrors({});
//       } else {
//         alert("Failed to submit");
//       }
//     } catch (error) {
//       alert("Server error: " + error.message);
//     }
//   };

//   return (
//     <>
//       <Navbar />
//       <motion.div
//         className="form-wrapper stunning-form"
//         initial={{ opacity: 0, y: 60 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.8, ease: "easeOut" }}
//       >
//         <motion.h2 layoutId="form-title" className="form-title">
//           <FaWheelchair/> Equipment Donation Form
//         </motion.h2>

//         <div className="form-group">
//           <label>Email Id</label>
//           <input
//             type="email"
//             name="email"
//             value={formData.email}
//             onChange={handleChange}
//             placeholder="example@mail.com"
//             readOnly
//           />
//           {errors.email && <span className="error">{errors.email}</span>}
//         </div>

//         <div className="form-row">
//           <div className="form-group">
//             <label>Equipment</label>
//             <input
//               type="text"
//               name="equipment"
//               value={formData.equipment}
//               onChange={handleChange}
//               placeholder="e.g., wheelchar"
//             />
//             {errors.equipment && <span className="error">{errors.equipment}</span>}
//           </div>

//           <div className="form-group">
//             <label>Condition</label>
//             <input
//               type="text"
//               name="condition"
//               value={formData.condition}
//               onChange={handleChange}
//               placeholder="Good"
//             />
//             {errors.condition && <span className="error">{errors.condition}</span>}
//           </div>

//         </div>

//  <div className="form-group">
//           <label>Equipment Image</label>
//           <input type="file" accept="image/*" onChange={handleImageChange} />
//           {preview && (
//             <img
//               src={preview}
//               alt="Preview"
//               style={{ height: "100px",width:"300px", marginTop: "10px", borderRadius: "8px" }}
//             />
//           )}
//         </div>
        
//         <div className="form-group">
//           <label>Other Info</label>
//           <textarea
//             name="otherInfo"
//             value={formData.otherInfo}
//             onChange={handleChange}
//             placeholder="Any additional notes..."
//           />
//         </div>

       

//         <motion.div className="button-row">
//           <motion.button
//             whileHover={{ scale: 1.05 }}
//             whileTap={{ scale: 0.95 }}
//             className="btn public"
//             onClick={() => handleSubmit("public")}
//           >
//             🚀 Avail To Public
//           </motion.button>
//           <motion.button
//             whileHover={{ scale: 1.05 }}
//             whileTap={{ scale: 0.95 }}
//             className="btn update"
//             onClick={() => handleSubmit("update")}
//           >
//             🔄 Update
//           </motion.button>
//         </motion.div>
//       </motion.div>
//     </>
//   );
// };

// export default Availequipment;
