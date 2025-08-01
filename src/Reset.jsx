import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Reset() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleReset = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('https://aushlink-server.onrender.com/reset/send-reset-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();
      setMessage(data.msg);

      if (data.status) {
        setEmail('');
        setTimeout(() => navigate('/login'), 3000);
      }
    } catch (error) {
      setMessage('Something went wrong. Try again.');
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-blue-200 to-blue-300 p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
        <h2 className="text-3xl font-bold text-center text-blue-700 mb-6">Reset Password</h2>

        <form onSubmit={handleReset} className="space-y-5">
          <div>
            <label htmlFor="email" className="block font-medium text-gray-700 mb-1">
              Email address
            </label>
            <input
              type="email"
              id="email"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Enter your email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-semibold shadow transition duration-300"
          >
            Send Reset Link
          </button>
        </form>

        {message && (
          <div className="mt-4 text-sm text-center text-blue-800 bg-blue-100 px-4 py-2 rounded-lg">
            {message}
          </div>
        )}

        <p className="text-center mt-6 text-sm text-gray-600">
          <a href="/login" className="text-blue-500 hover:underline font-medium">
            Back to Login
          </a>
        </p>
      </div>
    </div>
  );
}
