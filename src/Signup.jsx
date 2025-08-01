import React, { useState } from "react";
import axios from "axios";

const SignUp = () => {
  const [selectedUserType, setSelectedUserType] = useState("");

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    userType: "",
    contact: "",
    dateOfSignup: new Date().toISOString().split("T")[0],
  });

  const [otp, setOtp] = useState("");
  const [showOtpInput, setShowOtpInput] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [emailVerified, setEmailVerified] = useState(false);
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState("");

  const validate = () => {
    const err = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[6-9]\d{9}$/;

    if (!formData.email) err.email = "Email is required";
    else if (!emailRegex.test(formData.email)) err.email = "Invalid email";

    if (!formData.password) err.password = "Password is required";
    else if (formData.password.length < 6)
      err.password = "Minimum 6 characters required";

    if (!formData.userType) err.userType = "User type is required";

    if (!formData.contact) err.contact = "Contact is required";
    else if (!phoneRegex.test(formData.contact))
      err.contact = "Invalid contact number";

    if (!emailVerified) err.otp = "Please verify your email with OTP";

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const sendOtp = async () => {
    if (!formData.email) {
      setErrors({ email: "Enter email first" });
      return;
    }
    try {
      const resp = await axios.post("https://aushlink-server.onrender.com/otp/send", {
        email: formData.email,
      });
      if (resp.data.status) {
        setOtpSent(true);
        setShowOtpInput(true);
        alert("OTP sent to email.");
      } else {
        alert(resp.data.msg || "Failed to send OTP");
      }
    } catch (error) {
      alert("Send OTP error: " + error.message);
    }
  };

  const verifyOtp = async () => {
    try {
      const resp = await axios.post("https://aushlink-server.onrender.com/otp/verify", {
        email: formData.email,
        otp,
      });
      if (resp.data.status) {
        setEmailVerified(true);
        setShowOtpInput(false);
        alert("✅ Email verified");
      } else {
        alert("❌ Invalid OTP");
      }
    } catch (error) {
      alert("OTP verification failed: " + error.message);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccessMessage("");

    if (validate()) {
      try {
        const url = "https://aushlink-server.onrender.com/signup/signupuser";
        const resp = await axios.post(url, formData);
        if (resp.data.status) {
          setSuccessMessage(resp.data.msg);
          setFormData({
            email: "",
            password: "",
            userType: selectedUserType || "",
            contact: "",
            dateOfSignup: new Date().toISOString().split("T")[0],
          });
          alert(resp.data.token);
          localStorage.setItem("token", resp.data.token);
          setOtp("");
          setOtpSent(false);
          setEmailVerified(false);
          setShowOtpInput(false);
          setErrors({});
          setSelectedUserType("");
        } else {
          setErrors({ email: resp.data.msg });
        }
      } catch (error) {
        alert("Server error: " + error.message);
      }
    }
  };

  const handleCardSelect = (type) => {
    setSelectedUserType(type);
    setFormData((prev) => ({ ...prev, userType: type }));
  };

  const handleBack = () => {
    setSelectedUserType("");
    setFormData({
      email: "",
      password: "",
      userType: "",
      contact: "",
      dateOfSignup: new Date().toISOString().split("T")[0],
    });
    setOtp("");
    setOtpSent(false);
    setEmailVerified(false);
    setShowOtpInput(false);
    setErrors({});
    setSuccessMessage("");
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600&display=swap');

        * {
          box-sizing: border-box;
        }

        body, html, #root {
          margin: 0;
          height: 100%;
          background: linear-gradient(135deg, #121212 0%, #1e1e2f 100%);
          font-family: 'Inter', sans-serif;
          color: #e6e8ea;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 2rem 1rem;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
          user-select: none;
        }

        .container {
          background: rgba(30, 30, 47, 0.85);
          backdrop-filter: blur(12px);
          border-radius: 18px;
          box-shadow:
            0 8px 24px rgba(0, 0, 0, 0.7),
            inset 0 0 40px rgba(74, 144, 226, 0.12);
          width: 420px;
          max-width: 100%;
          padding: 3rem 3rem 3.5rem;
          position: relative;
          transition: all 0.3s ease;
        }

        h2 {
          font-weight: 600;
          font-size: 2.2rem;
          margin-bottom: 2.4rem;
          color: #dce6f7;
          text-align: center;
          letter-spacing: 0.02em;
        }

        button.back-btn {
          position: absolute;
          top: 1.5rem;
          left: 1.5rem;
          background: none;
          border: none;
          color: #9bb3cc;
          font-weight: 600;
          font-size: 1.3rem;
          cursor: pointer;
          transition: color 0.3s ease;
          user-select: none;
          filter: drop-shadow(0 0 1px #4a90e2aa);
        }
        button.back-btn:hover {
          color: #72a6f9;
        }

        .card-container {
          display: flex;
          gap: 1.6rem;
          justify-content: center;
          flex-wrap: nowrap;
        }

        /* Testimonial style cards */
        .card {
          position: relative;
          flex: 1 1 200px;
          max-width: 220px;
          background: linear-gradient(145deg, #2b2b3f, #242438);
          border-radius: 24px;
          padding: 2.4rem 2rem 3rem 2rem;
          cursor: pointer;
          box-shadow:
            6px 6px 10px #1f1f2e,
            -6px -6px 14px #35354d;
          color: #aab8cc;
          text-align: left;
          transition: all 0.35s ease;
          user-select: none;
          filter: drop-shadow(0 0 3px #000000aa);
          display: flex;
          flex-direction: column;
          justify-content: flex-start;
        }
        .card:hover,
        .card:focus-visible {
          background: linear-gradient(145deg, #3a4a7c, #36466f);
          box-shadow:
            8px 8px 18px #23355f,
            -8px -8px 22px #4a6ac9;
          color: #dbe3ff;
          outline: none;
          filter: drop-shadow(0 0 6px #4a90e2cc);
        }

        /* Quotation marks styling */
        .quote-mark {
          font-size: 2.6rem;
          line-height: 1;
          font-weight: 700;
          margin-bottom: 0.4rem;
          user-select: none;
          color: #8eb1d9;
        }
        .quote-mark.alt {
          color: #a1cf7d; /* green for donor card */
        }

        .card p {
          font-style: italic;
          font-weight: 400;
          font-size: 1rem;
          line-height: 1.4;
          margin-bottom: 2rem;
          color: inherit;
          user-select: none;
        }

        .card-footer {
          margin-top: auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
          color: inherit;
          font-weight: 600;
          font-size: 0.95rem;
          user-select: none;
        }

        .footer-info {
          display: flex;
          flex-direction: column;
          gap: 0.15rem;
        }
        .footer-name {
          font-weight: 700;
          font-size: 1.1rem;
          color: #d2dbe9;
        }
        .footer-role {
          font-size: 0.85rem;
          color: #7b8db8;
        }

        /* Colored footer bars */
        .footer-bar {
          width: 50px;
          height: 8px;
          border-radius: 4px;
          filter: drop-shadow(0 0 5px #00000080);
        }
        .footer-bar.donor {
          background: #a1cf7d; /* green */
        }
        .footer-bar.needy {
          background: #3a75c4; /* blue */
        }

        form label {
          display: block;
          margin-bottom: 0.45rem;
          font-weight: 600;
          font-size: 1rem;
          color: #b0b9cc;
          letter-spacing: 0.015em;
          user-select: text;
        }

        form input[type="text"],
        form input[type="password"],
        form input[type="email"] {
          width: 100%;
          padding: 0.7rem 1rem;
          border-radius: 14px;
          border: 2px solid #353a52;
          background-color: #232537;
          color: #d7d9e3;
          font-size: 1.05rem;
          font-weight: 400;
          transition: border-color 0.35s ease, box-shadow 0.35s ease;
          outline-offset: 3px;
          user-select: text;
        }
        form input::placeholder {
          color: #7f86a0;
          font-style: italic;
        }
        form input[type="text"]:focus,
        form input[type="password"]:focus,
        form input[type="email"]:focus {
          border-color: #5c92f3;
          box-shadow: 0 0 8px #5c92f3aa;
          outline: none;
          color: #e8ebf8;
        }
        form input[disabled] {
          background-color: #1c1c28;
          color: #6f758a;
          border-color: #2e3145;
          cursor: not-allowed;
          box-shadow: none;
        }

        button.btn-primary {
          margin-top: 1.8rem;
          width: 100%;
          padding: 0.85rem 1.3rem;
          font-size: 1.15rem;
          font-weight: 700;
          background: linear-gradient(135deg, #5c92f3, #385fc5);
          border: none;
          border-radius: 16px;
          color: #f5f9ff;
          box-shadow: 0 6px 12px #4975dd88;
          cursor: pointer;
          transition: background 0.3s ease, box-shadow 0.3s ease;
          user-select: none;
        }
        button.btn-primary:hover:not(:disabled) {
          background: linear-gradient(135deg, #4073f9, #264fb1);
          box-shadow: 0 10px 18px #264fb188;
        }
        button.btn-primary:disabled {
          background: #354a7a88;
          cursor: not-allowed;
          box-shadow: none;
        }

        .error-msg {
          color: #f86a6a;
          font-size: 0.9rem;
          margin-top: 0.3rem;
          font-weight: 600;
          user-select: none;
        }

        .success-msg {
          color: #86f86a;
          font-size: 1rem;
          font-weight: 700;
          margin-top: 1rem;
          text-align: center;
          user-select: none;
          text-shadow: 0 0 6px #a8fba8aa;
        }

        .otp-container {
          margin-top: 1rem;
          display: flex;
          gap: 0.8rem;
          align-items: center;
          user-select: none;
        }

        .otp-container input {
          flex: 1;
          padding: 0.7rem 1rem;
          border-radius: 14px;
          border: 2px solid #353a52;
          background-color: #232537;
          color: #d7d9e3;
          font-size: 1.05rem;
          font-weight: 400;
          transition: border-color 0.35s ease, box-shadow 0.35s ease;
          outline-offset: 3px;
        }

        .otp-container input::placeholder {
          color: #7f86a0;
          font-style: italic;
        }

        .otp-container input:focus {
          border-color: #5c92f3;
          box-shadow: 0 0 8px #5c92f3aa;
          outline: none;
          color: #e8ebf8;
        }

        .otp-container button {
          padding: 0.65rem 1.3rem;
          background: linear-gradient(135deg, #5c92f3, #385fc5);
          border: none;
          border-radius: 14px;
          color: #f5f9ff;
          font-weight: 700;
          font-size: 1rem;
          cursor: pointer;
          transition: background 0.3s ease, box-shadow 0.3s ease;
          user-select: none;
        }
        .otp-container button:hover {
          background: linear-gradient(135deg, #4073f9, #264fb1);
          box-shadow: 0 6px 12px #264fb188;
        }

        @media (max-width: 500px) {
          .card-container {
            flex-direction: column;
            gap: 1.8rem;
          }
          .card {
            max-width: 100%;
          }
          .container {
            width: 90vw;
            padding: 2rem 1.5rem 2.5rem 1.5rem;
          }
        }
      `}</style>

      <div className="container" role="main">
        {!selectedUserType ? (
          <>
            <h2>Select Your User Type</h2>
            <div className="card-container" role="list" aria-label="User types">
              <div
                role="listitem"
                tabIndex={0}
                className="card"
                aria-pressed="false"
                aria-label="needy user type"
                onClick={() => handleCardSelect("needy")}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    handleCardSelect("needy");
                  }
                }}
              >
                <div className="quote-mark" aria-hidden="true">“</div>
                <p>
                  Seeking support, resources, or assistance to improve my situation.
                </p>
                <div className="card-footer">
                  <div className="footer-info">
                    <span className="footer-name">needy</span>
                    <span className="footer-role">User Type</span>
                  </div>
                  <div className="footer-bar needy" aria-hidden="true"></div>
                </div>
              </div>

              <div
                role="listitem"
                tabIndex={0}
                className="card"
                aria-pressed="false"
                aria-label="donor user type"
                onClick={() => handleCardSelect("donor")}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    handleCardSelect("donor");
                  }
                }}
              >
                <div className="quote-mark alt" aria-hidden="true">“</div>
                <p>
                  Offering help, donations, or support to those in need.
                </p>
                <div className="card-footer">
                  <div className="footer-info">
                    <span className="footer-name">donor</span>
                    <span className="footer-role">User Type</span>
                  </div>
                  <div className="footer-bar donor" aria-hidden="true"></div>
                </div>
              </div>
            </div>
          </>
        ) : (
          <>
            <button
              type="button"
              className="back-btn"
              aria-label="Go back to user type selection"
              onClick={handleBack}
            >
              ← Back
            </button>
            <h2>Sign Up as {selectedUserType}</h2>
            <form onSubmit={handleSubmit} noValidate>
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                aria-describedby="email-error"
                required
                placeholder="your.email@example.com"
                autoComplete="email"
              />
              {errors.email && (
                <div id="email-error" className="error-msg" role="alert">
                  {errors.email}
                </div>
              )}

              <div className="otp-container">
                {!otpSent && (
                  <button
                    type="button"
                    onClick={sendOtp}
                    aria-label="Send OTP to email"
                    disabled={!formData.email}
                  >
                    Send OTP
                  </button>
                )}

                {showOtpInput && (
                  <>
                    <input
                      type="text"
                      name="otp"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      placeholder="Enter OTP"
                      aria-describedby="otp-error"
                      maxLength={6}
                      autoComplete="one-time-code"
                    />
                    <button
                      type="button"
                      onClick={verifyOtp}
                      aria-label="Verify OTP"
                      disabled={otp.length !== 6}
                    >
                      Verify
                    </button>
                  </>
                )}
              </div>
              {errors.otp && (
                <div id="otp-error" className="error-msg" role="alert">
                  {errors.otp}
                </div>
              )}
              {emailVerified && (
                <div
                  className="success-msg"
                  role="status"
                  aria-live="polite"
                  aria-atomic="true"
                >
                  Email verified ✓
                </div>
              )}

              <label htmlFor="password">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                aria-describedby="password-error"
                placeholder="Enter password"
                required
                autoComplete="new-password"
              />
              {errors.password && (
                <div id="password-error" className="error-msg" role="alert">
                  {errors.password}
                </div>
              )}

              <label htmlFor="contact">Contact Number</label>
              <input
                id="contact"
                name="contact"
                type="text"
                value={formData.contact}
                onChange={handleChange}
                aria-describedby="contact-error"
                placeholder="10-digit phone number"
                required
                maxLength={10}
                inputMode="numeric"
              />
              {errors.contact && (
                <div id="contact-error" className="error-msg" role="alert">
                  {errors.contact}
                </div>
              )}

              <button
                type="submit"
                className="btn-primary"
                disabled={!emailVerified}
                aria-disabled={!emailVerified}
              >
                Sign Up
              </button>

              {successMessage && (
                <div
                  className="success-msg"
                  role="alert"
                  aria-live="polite"
                  aria-atomic="true"
                >
                  {successMessage}
                </div>
              )}
            </form>
          </>
        )}
      </div>
    </>
  );
};

export default SignUp;
