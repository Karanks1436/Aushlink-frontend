import React, { useState, useEffect } from "react";
import { FiUploadCloud } from "react-icons/fi";

import axios from "axios";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";

const Donordetails = () => {
    const [formData, setFormData] = useState({
        name: "", email: "", age: "", gender: "", address: "", city: "",
        contact: "", qualification: "", occupation: "",
        profilePic: null, aadhaarFront: null, aadhaarRear: null,
    });

    const [preview, setPreview] = useState({
        profilePic: "", aadhaarFront: "", aadhaarRear: "",
    });

    const [errors, setErrors] = useState({});
    const [successMessage, setSuccessMessage] = useState("");
    const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
    const [showNavbar, setShowNavbar] = useState(false);

const navigate = useNavigate();
    useEffect(() => {
          const storedEmail = localStorage.getItem('email');
  if (storedEmail) {
    setFormData((prev) => ({ ...prev, email: storedEmail }));
  }
        const handleResize = () => {
            setIsMobile(window.innerWidth < 768);
        };
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);

       
    }, []);
    useEffect(() => {
  if (formData.email) {
    handleFind(); 
  }
 
}, [formData.email]);


    const handleChange = (e) => {
        const { name, value, files } = e.target;
        if (["profilePic", "aadhaarFront", "aadhaarRear"].includes(name)) {
            const file = files[0];
            if (file) {
                setFormData((prev) => ({ ...prev, [name]: file }));
                const reader = new FileReader();
                reader.onloadend = () => {
                    setPreview((prev) => ({ ...prev, [name]: reader.result }));
                };
                reader.readAsDataURL(file);
            }
        } else {
            setFormData((prev) => ({ ...prev, [name]: value }));
        }
    };

    const validate = () => {
        const tempErrors = {};
        if (!formData.name.trim()) tempErrors.name = "Name is required";
        if (!formData.email.includes("@")) tempErrors.email = "Valid email required";
        if (!String(formData.contact).match(/^[0-9]{10}$/)) tempErrors.contact = "10-digit contact required";
        if (!formData.aadhaarFront && !preview.aadhaarFront) tempErrors.aadhaarFront = "Aadhar front required";
        if (!formData.aadhaarRear && !preview.aadhaarRear) tempErrors.aadhaarRear = "Aadhar rear required";
        setErrors(tempErrors);
        return Object.keys(tempErrors).length === 0;
    };

    const buildFormData = () => {
        const data = new FormData();
        for (const key in formData) {
            if (["profilePic", "aadhaarFront", "aadhaarRear"].includes(key)) {
                if (formData[key] instanceof File) {
                    data.append(key, formData[key]);
                } else if (preview[key]) {
                    data.append(key, preview[key]);
                }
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
            const resp = await axios.post("https://aushlink-server.onrender.com/donor/donordetails", buildFormData(), {
                headers: { "Content-Type": "multipart/form-data" },
            });

            if (resp.data.status) {
                setSuccessMessage("✅ Record saved successfully.");
                setErrors({});
                setFormData({
                    name: "", email: "", age: "", gender: "", address: "", city: "",
                    contact: "", qualification: "", occupation: "",
                    profilePic: null, aadhaarFront: null, aadhaarRear: null,
                });
                setPreview({ profilePic: "", aadhaarFront: "", aadhaarRear: "" });
                  setShowNavbar(true); // ✅ Show navbar after first save
                navigate("/donor-availmedicine")
            } else {
                setErrors({ email: resp.data.msg });
            }
        } catch (err) {
            alert("Save Error: " + err.message);
        }
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        if (!validate()) return;

        try {
            const resp = await axios.post("https://aushlink-server.onrender.com/donor/update", buildFormData(), {
                headers: { "Content-Type": "multipart/form-data" },
            });

            if (resp.data.status || resp.data.msg) {
                setSuccessMessage("✅ Record updated successfully.");
                setErrors({});
                navigate("/donor-availmedicine")

            } else {
                alert(resp.data.msg || "Update failed");
            }
        } catch (err) {
            alert("Update error: " + err.message);
        }
    };

   const handleFind = async () => {
    try {
        const resp = await axios.get(`https://aushlink-server.onrender.com/donor/find?email=${formData.email}`);
        if (resp.data.status) {
            const donor = resp.data.obj;
            setFormData({
                ...formData,
                ...donor,
                profilePic: null,
                aadhaarFront: null,
                aadhaarRear: null,
            });
            setPreview({
                profilePic: donor.profilePic || "",
                aadhaarFront: donor.aadhaarFront || "",
                aadhaarRear: donor.aadhaarRear || "",
            });
            setErrors({});
            setShowNavbar(true); // ✅ Show navbar if data exists
        } else {
            setShowNavbar(false); // No data yet
        }
    } catch (err) {
        alert("Find error: " + err.message);
    }
};

    const styles = {
  wrapper: {
    minHeight: "100vh",
    backgroundImage: `url('https://images.unsplash.com/photo-1588776814546-d69cddfb2d5c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2850&q=80')`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "40px",
  },
  card: {
    width: "100%",
    maxWidth: "1100px",
    backgroundColor: "rgba(20, 20, 20, 0.8)",
    borderRadius: "15px",
    display: "flex",
    flexDirection: isMobile ? "column" : "row",
    overflow: "hidden",
    boxShadow: "0 20px 50px rgba(0,0,0,0.6)",
    fontFamily: "'Segoe UI', sans-serif",
    backdropFilter: "blur(10px)",
    WebkitBackdropFilter: "blur(10px)",
  },
  leftSection: {
    flex: 1,
    backgroundColor: "rgba(30, 30, 30, 0.7)",
    padding: isMobile ? "20px" : "40px 30px",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    borderRadius: "16px",
    color: "#f5f5f5",
  },
  rightSection: {
    flex: 1,
    backgroundColor: "rgba(45, 45, 45, 0.7)",
    padding: isMobile ? "20px" : "40px 30px",
    display: "flex",
    flexDirection: "column",
    gap: "16px",
    borderRadius: "16px",
    color: "#f5f5f5",
  },
  heading: {
    fontSize: "22px",
    marginBottom: "15px",
    color: "#00d8ff",
    fontWeight: "bold",
  },
  headingRight: {
    fontSize: "22px",
    marginBottom: "15px",
    color: "#00d8ff",
    fontWeight: "bold",
  },
  success: {
    color: "#00ff99",
    fontWeight: "bold",
    marginBottom: "10px",
  },
  input: {
    padding: "12px",
    fontSize: "16px",
    borderRadius: "6px",
    border: "1px solid #444",
    outline: "none",
    backgroundColor: "#1c1c1c",
    color: "#fff",
  },
  textarea: {
    padding: "12px",
    fontSize: "16px",
    borderRadius: "6px",
    border: "1px solid #444",
    backgroundColor: "#1c1c1c",
    color: "#fff",
    resize: "vertical",
    height: "80px",
  },
  label: {
    fontWeight: "600",
    color: "#ddd",
    marginTop: "10px",
  },
  fileInput: {
    background: "#2c2c2c",
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #444",
    color: "#fff",
  },
  image: {
    width: "120px",
    height: "auto",
    borderRadius: "8px",
    marginTop: "8px",
    boxShadow: "0 0 8px rgba(255,255,255,0.1)",
  },
  buttonGroup: {
    display: "flex",
    flexDirection: isMobile ? "column" : "row",
    justifyContent: "space-between",
    gap: "10px",
    marginTop: "20px",
  },
  dropzoneBox: {
    border: "2px dashed #666",
    borderRadius: "10px",
    padding: "20px",
    backgroundColor: "#1f1f1f",
    textAlign: "center",
    color: "#ccc",
    cursor: "pointer",
    marginBottom: "10px",
    transition: "0.3s",
  },
  dropzoneText: {
    fontSize: "14px",
    marginTop: "8px",
    color: "#888",
  },
  dropIcon: {
    fontSize: "32px",
    color: "#aaa",
  },
  imagePreview: {
    width: "120px",
    height: "auto",
    borderRadius: "8px",
    marginTop: "10px",
    boxShadow: "0 0 8px rgba(255,255,255,0.1)",
  },
  saveButton: {
    flex: 1,
    padding: "12px",
    backgroundColor: "#00d8ff",
    color: "#000",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
    transition: "0.3s",
  },
  updateButton: {
    flex: 1,
    padding: "12px",
    backgroundColor: "#fff",
    color: "#000",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
  },
  findButton: {
    padding: "12px 20px",
    backgroundColor: "#000",
    color: "#fff",
    border: "1px solid #444",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "bold",
  },
  row: {
    display: "flex",
    gap: "10px",
    flexDirection: isMobile ? "column" : "row",
    alignItems: isMobile ? "stretch" : "center",
  },
  error: {
    color: "#ff6b6b",
    fontSize: "13px",
  },
};

    return (
        <>
        {/* <Navbar/> */}
         {showNavbar && <Navbar />}
        <div style={styles.wrapper}>
            <div style={styles.card}>
                <div style={styles.leftSection}>
          <h1 className="text-green-500">!Please complete the details and documents form to continue</h1>
                    <h2 style={styles.heading}>General Information</h2>
                    {successMessage && <p style={styles.success}>{successMessage}</p>}
                    <input name="name" value={formData.name} onChange={handleChange} placeholder="Full Name" style={styles.input} />
                    {errors.name && <span style={styles.error}>{errors.name}</span>}
                    <div style={styles.row}>
                        <input name="email" value={formData.email} placeholder="Email" onChange={handleChange} style={{ ...styles.input, flex: 1 }} readOnly/>
                        {/* <button type="button" onClick={handleFind} style={styles.findButton}>Find</button> */}
                    </div>
                    {errors.email && <span style={styles.error}>{errors.email}</span>}
                    <input name="age" value={formData.age} placeholder="Age" onChange={handleChange} style={styles.input} maxLength={3}/>
                    <select name="gender" value={formData.gender} onChange={handleChange} style={styles.input}>
                        <option value="">Select Gender</option>
                        <option>Male</option>
                        <option>Female</option>
                        <option>Other</option>
                    </select>
                    <textarea name="address" value={formData.address} onChange={handleChange} placeholder="Address" style={styles.textarea} />
                    <input name="city" value={formData.city} placeholder="City" onChange={handleChange} style={styles.input} />
                    <input name="contact" value={formData.contact} maxLength={10} placeholder="Contact" onChange={handleChange} style={styles.input} />
                    {errors.contact && <span style={styles.error}>{errors.contact}</span>}
                    <select name="qualification" value={formData.qualification} onChange={handleChange} style={styles.input}>
                        <option value="">Select Qualification</option>
                        <option>Doctorate / PhD</option>
                        <option>Post Graduate (PG)</option>
                        <option>Graduate</option>
                        <option>Diploma</option>
                        <option>12th</option>
                        <option>10th</option>
                        <option>8th</option>
                        <option>Below 8th</option>
                        <option>None</option>
                        <option>Other</option>
                    </select>
                    <select name="occupation" value={formData.occupation} onChange={handleChange} style={styles.input}>
                        <option value="">Select Occupation</option>
                        <option>Student</option>
                        <option>Government Job</option>
                        <option>Private Job</option>
                        <option>Business</option>
                        <option>Self-Employed</option>
                        <option>Doctor</option>
                        <option>Nurse</option>
                        <option>Pharmacist</option>
                        <option>Medical Lab Technician</option>
                        <option>Healthcare Assistant</option>
                        <option>Dentist</option>
                        <option>Physiotherapist</option>
                        <option>Paramedic</option>
                        <option>Medical Representative</option>
                        <option>Homemaker</option>
                        <option>Farmer</option>
                        <option>Retired</option>
                        <option>Unemployed</option>
                        <option>Other</option>
                    </select>
                </div>

                <div style={styles.rightSection}>
                    <h2 style={styles.headingRight}>Documents & Photos</h2>

                  {/* Profile Picture */}
<label style={styles.label}>Profile Picture</label>
<label style={styles.dropzoneBox}>
  <div style={styles.dropIcon}><center><FiUploadCloud/></center> </div>
  <div style={styles.dropzoneText}>Browse Files<br />or drag and drop</div>
  <input
    type="file"
    name="profilePic"
    onChange={handleChange}
    style={{ display: "none" }}
  />
</label>
{preview.profilePic && (
  <center>
    <img src={preview.profilePic} alt="Profile" style={styles.imagePreview} />
  </center>
)}

{/* Aadhaar Front */}
<label style={styles.label}>Aadhaar Front</label>
<label style={styles.dropzoneBox}>
    <div style={styles.dropIcon}><center><FiUploadCloud/></center> </div>

  <div style={styles.dropzoneText}>Browse Files<br />or drag and drop</div>
  <input
    type="file"
    name="aadhaarFront"
    onChange={handleChange}
    style={{ display: "none" }}
  />
</label>
{preview.aadhaarFront && (
  <center>
    <img src={preview.aadhaarFront} alt="Aadhaar Front" style={styles.imagePreview} />
  </center>
)}
{errors.aadhaarFront && <span style={styles.error}>{errors.aadhaarFront}</span>}

{/* Aadhaar Rear */}
<label style={styles.label}>Aadhaar Rear</label>
<label style={styles.dropzoneBox}>
    <div style={styles.dropIcon}><center><FiUploadCloud/></center> </div>

  <div style={styles.dropzoneText}>Browse Files<br />or drag and drop</div>
  <input
    type="file"
    name="aadhaarRear"
    onChange={handleChange}
    style={{ display: "none" }}
  />
</label>
{preview.aadhaarRear && (
  <center>
    <img src={preview.aadhaarRear} alt="Aadhaar Rear" style={styles.imagePreview} />
  </center>
)}
{errors.aadhaarRear && <span style={styles.error}>{errors.aadhaarRear}</span>}

                    <div style={styles.buttonGroup}>
                        <button onClick={handleSave} style={styles.saveButton}>Save</button>
                        <button onClick={handleUpdate} style={styles.updateButton}>Update</button>
                    </div>
                </div>
            </div>
        </div>
        </>
    );
};

export default Donordetails;



