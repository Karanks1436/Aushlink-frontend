import React, { useState } from 'react';
import axios from "axios";
import { useNavigate } from 'react-router-dom';
import "./App.css";

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false); // <-- NEW

  const validate = () => {
    const err = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email) err.email = 'Email is required';
    else if (!emailRegex.test(formData.email)) err.email = 'Invalid email';
    if (!formData.password) err.password = 'Password is required';
    else if (formData.password.length < 6) err.password = 'Min 6 characters required';
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setMessage('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    if (!agreeTerms) {
      setMessage("Please agree to Terms & Conditions to continue.");
      return;
    }

    try {
      const url = "https://aushlink-server.onrender.com/login/loginuser";
      const resp = await axios.post(url, formData);
      const data = resp.data;

      if (data.status) {
        setMessage(data.msg);
        localStorage.setItem("email", formData.email);
        localStorage.setItem("userType", data.userType);
        localStorage.setItem("token", data.token);

        setTimeout(() => {
          alert("Session expired! Logging out...");
          localStorage.removeItem("email");
          localStorage.removeItem("userType");
          localStorage.removeItem("token");
          navigate("/login");
        }, 3600000); // 1 hour

        await fetch('https://aushlink-server.onrender.com/login/send-login-email', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'authorization': `Bearer ${data.token}`
          },
          body: JSON.stringify({ email: formData.email }),
        });

        setMessage("✅ Login and email sent successfully.");

        if (data.userType === "needy") navigate("/needy-dashboard");
        else if (data.userType === "donor") navigate("/donor-dashboard");
        else if (data.userType === "admin") navigate("/admin-dashboard-medibond");
      } else {
        setMessage(data.msg);
      }
    } catch (error) {
      alert("Server error: " + error.message);
    }
  };

  return (
    <div className="flex h-screen text-white bg-black font-sans">
     {/* Left Panel – Image with Terms Cards Overlay */}
<div className="w-1/2 hidden md:flex items-center justify-center bg-black relative overflow-hidden">
  <img
    src="https://wallpapergod.com/images/hd/dark-abstract-1920X1080-wallpaper-wtfsc6go1ayitq1p.jpeg"
    alt="Login illustration"
    className="w-full h-full object-cover opacity-70"
  />

  {/* Overlay Title */}
  <div className="absolute bottom-6 left-6 text-white text-xl font-semibold tracking-wide">
    AushLink
  </div>

  {/* Terms and Conditions Cards for Needy */}
  <div className="absolute top-10 left-6 right-6 space-y-4">
    {/* Card 1 */}
    <div className="bg-[#1f2937] text-white p-4 rounded-lg shadow-lg border-l-4 border-red-500 flex items-start justify-between">
      <div>
        <div className="text-sm text-gray-300 font-medium">Needy</div>
        <div className="text-base font-semibold">
          Must Have Doctor Prescription
        </div>
        <p className="text-sm mt-1 text-gray-400">
          No medicine will be provided without a valid doctor prescription.
        </p>
      </div>
      <div className="text-red-400 text-2xl ml-3">🩺</div>
    </div>

    {/* Card 2 */}
    <div className="bg-[#1f2937] text-white p-4 rounded-lg shadow-lg border-l-4 border-yellow-500 flex items-start justify-between">
      <div>
        <div className="text-sm text-gray-300 font-medium">Needy</div>
        <div className="text-base font-semibold">
          Prescription Validity Period
        </div>
        <p className="text-sm mt-1 text-gray-400">
          Prescription must be fresh, not older than 1 week from the date of request.
        </p>
      </div>
      <div className="text-yellow-400 text-2xl ml-3">📅</div>
    </div>

 {/* Card 3 */}
    <div className="bg-[#1f2937] text-white p-4 rounded-lg shadow-lg border-l-4 border-blue-500 flex items-start justify-between">
      <div>
        <div className="text-sm text-gray-300 font-medium">Donor</div>
        <div className="text-base font-semibold">
          Prescription Check
        </div>
        <p className="text-sm mt-1 text-gray-400">
         If donor checks and verifies that needy has a valid prescription, he can donate medicine.
        </p>
      </div>
      <div className="text-yellow-400 text-2xl ml-3">📃</div>
    </div>


 {/* Card 4 */}
    <div className="bg-[#1f2937] text-white p-4 rounded-lg shadow-lg border-l-4 border-green-500 flex items-start justify-between">
      <div>
        <div className="text-sm text-gray-300 font-medium">Both</div>
        <div className="text-base font-semibold">
          Verification Must
        </div>
        <p className="text-sm mt-1 text-gray-400">
         If any mishappening happen , action will be taken on both needy and donor we are not responsible for any loss.
        </p>
      </div>
      <div className="text-yellow-400 text-2xl ml-3">🪪</div>
    </div>

  </div>
</div>


      {/* Right Panel */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-8 bg-black">
        <div className="w-full max-w-md space-y-8">
          <div className="flex justify-end text-sm text-gray-400">
            <span>Don’t have an account?</span>
            <a href="/signup" className="ml-2 px-4 py-1 bg-white text-black rounded-md font-semibold hover:shadow-md transition">Create profile</a>
          </div>

          <h2 className="text-2xl font-semibold text-white">
            Get exclusive access to <span className="text-blue-500">AushLink</span>
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email */}
            <div>
              <div className="flex items-center border-b border-gray-700 focus-within:border-blue-500">
                <span className="pl-2 pr-1 text-blue-400 text-xl">@</span>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email"
                  required
                  className="w-full py-2 px-2 bg-transparent text-white placeholder-gray-400 focus:outline-none"
                />
              </div>
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
            </div>

            {/* Password */}
            <div>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Password"
                  required
                  className="w-full py-2 px-3 bg-transparent border-b border-gray-700 placeholder-gray-400 text-white focus:outline-none focus:border-blue-500 pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 text-sm text-gray-400 hover:text-blue-400 focus:outline-none"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
              {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
            </div>

            {/* Terms & Conditions Checkbox */}
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="terms"
                checked={agreeTerms}
                onChange={() => setAgreeTerms(!agreeTerms)}
                className="form-checkbox h-4 w-4 text-blue-500"
              />
              <label htmlFor="terms" className="text-sm text-gray-300">
                I agree to the <a href="/terms-conditions" className="text-blue-400 underline">Terms & Conditions</a>
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={!agreeTerms}
              className={`w-full py-2 rounded-md font-semibold shadow-lg transition ${
                agreeTerms ? "bg-blue-600 hover:bg-blue-700" : "bg-gray-600 cursor-not-allowed"
              }`}
            >
              Login
            </button>

            {/* Forgot password */}
            <div className="text-center text-sm mt-2">
              <a href="/reset" className="text-gray-400 hover:underline">Forgot password?</a>
            </div>
          </form>

          {/* Social Login */}
          <div className="flex items-center justify-center gap-6 pt-4">
            <button className="bg-gray-800 hover:bg-gray-700 p-3 rounded-full shadow-md transition">
              <img src="https://cdn3d.iconscout.com/3d/premium/thumb/blood-donation-heart-box-3d-icon-download-in-png-blend-fbx-gltf-file-formats--shaped-symbol-charity-pack-healthcare-medical-icons-11920723.png?f=webp" alt="fb" className="w-6 h-6" />
            </button>
            <button className="bg-gray-800 hover:bg-gray-700 p-3 rounded-full shadow-md transition">
              <img src="https://png.pngtree.com/element_our/20190531/ourmid/pngtree-medical-staff-avatar-image_1297812.jpg" alt="med" className="w-6 h-6" />
            </button>
            <button className="bg-gray-800 hover:bg-gray-700 p-3 rounded-full shadow-md transition">
              <img src="https://png.pngtree.com/png-clipart/20240619/original/pngtree-drug-capsule-pill-from-prescription-in-drugstore-pharmacy-for-treatment-health-png-image_15366552.png" alt="pill" className="w-6 h-6" />
            </button>
          </div>

          {/* Message */}
          {message && <p className="text-sm text-green-400">{message}</p>}
        </div>
      </div>
    </div>
  );
};

export default Login;
