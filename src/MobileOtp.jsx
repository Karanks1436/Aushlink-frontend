import React, { useState } from "react";
import axios from "axios";

const MobileOtp = () => {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState(1);
  const [message, setMessage] = useState("");

  const sendOtp = async () => {
    try {
      const res = await axios.post("https://aushlink-server.onrender.com/otpmobile/send-otp-mob", { phone });
      setMessage(res.data.message);
      setStep(2);
    } catch (err) {
      setMessage(err.response?.data?.message || "Error sending OTP");
    }
  };

  const verifyOtp = async () => {
    try {
      const res = await axios.post("https://aushlink-server.onrender.com/otpmobile/verify-otp-mob", {
        phone, 
        otp,
      });
      setMessage(res.data.message); 
    } catch (err) {
      setMessage(err.response?.data?.message || "Error verifying OTP");
    }
  };

  return (
    <div style={styles.container}>
      <h2>Phone OTP Verification</h2>
      {step === 1 ? (
        <>
          <input
            type="text"
            placeholder="Enter phone (e.g. +91XXXXXXXXXX)"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            style={styles.input}
          />
          <button onClick={sendOtp} style={styles.button}>Send OTP</button>
        </>
      ) : (
        <>
          <input
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            style={styles.input}
          />
          <button onClick={verifyOtp} style={styles.button}>Verify OTP</button>
        </>
      )}
      <p>{message}</p>
    </div>
  );
};

const styles = {
  container: { maxWidth: 400, margin: "auto", padding: 20, textAlign: "center" },
  input: { width: "100%", padding: 10, margin: "10px 0", fontSize: 16 },
  button: { padding: 10, width: "100%", fontSize: 16 },
};

export default MobileOtp;
