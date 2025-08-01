import React from 'react';
import { Link } from 'react-router-dom';

const TermsAndConditions = () => {
  return (
    <div className="min-h-screen bg-black text-white px-6 md:px-16 py-12 font-sans">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold mb-6 text-blue-400">Terms & Conditions</h1>
        <p className="mb-4 text-gray-300">
          Welcome to <span className="text-white font-semibold">AushLink</span>. By using our platform, you agree to comply with and be bound by the following terms and conditions.
        </p>

        <h2 className="text-xl font-semibold text-white mt-6 mb-2">1. Account Responsibility</h2>
        <p className="text-gray-400 mb-4">
          You are responsible for maintaining the confidentiality of your login credentials and any activities that occur under your account.
        </p>

        <h2 className="text-xl font-semibold text-white mt-6 mb-2">2. Data Privacy</h2>
        <p className="text-gray-400 mb-4">
          We collect and use your personal information only for the purpose of providing a secure and efficient donation experience. Your data will not be shared with third parties without your consent.
        </p>

        <h2 className="text-xl font-semibold text-white mt-6 mb-2">3. Donations</h2>
        <p className="text-gray-400 mb-4">
          Donors are expected to donate only genuine and non-expired medicines or equipment. AushLink reserves the right to verify and reject any suspicious listings.
        </p>

        <h2 className="text-xl font-semibold text-white mt-6 mb-2">4. Use of Platform</h2>
        <p className="text-gray-400 mb-4">
          You may not misuse the platform in any way that causes damage or disruption to our services or other users. Any such activity may result in account suspension.
        </p>

        <h2 className="text-xl font-semibold text-white mt-6 mb-2">5. Prescription Requirement 🩺</h2>
        <p className="text-gray-400 mb-4">
          <strong>Needy</strong> must provide a valid doctor’s prescription. No medicine will be given without verified documentation.
        </p>

        <h2 className="text-xl font-semibold text-white mt-6 mb-2">6. Prescription Validity 📅</h2>
        <p className="text-gray-400 mb-4">
          The submitted prescription must be recent—no older than 1 week from the date of the request.
        </p>

        <h2 className="text-xl font-semibold text-white mt-6 mb-2">7. Prescription Verification 📃</h2>
        <p className="text-gray-400 mb-4">
          Donors must verify that the needy has a valid, recent prescription before donating any medicine.
        </p>

        <h2 className="text-xl font-semibold text-white mt-6 mb-2">8. Joint Accountability ⚠️</h2>
        <p className="text-gray-400 mb-4">
          If any misuse or mishappening occurs, both donor and needy will be held accountable. AushLink is not responsible for any loss or legal dispute.
        </p>

        <h2 className="text-xl font-semibold text-white mt-6 mb-2">9. Medicine Authenticity Check 💊</h2>
        <p className="text-gray-400 mb-4">
          Donors must ensure the medicine is unexpired, sealed (if applicable), and stored in safe conditions before donation.
        </p>

        <h2 className="text-xl font-semibold text-white mt-6 mb-2">10. Duplicate Prescription Ban ⛔</h2>
        <p className="text-gray-400 mb-4">
          Submitting reused, duplicate, or fake prescriptions is strictly prohibited. Users caught doing so may be banned permanently.
        </p>

        <h2 className="text-xl font-semibold text-white mt-6 mb-2">11. Medical Advice Disclaimer ❌</h2>
        <p className="text-gray-400 mb-4">
          AushLink does not provide medical advice. Consult a licensed doctor before using any medication received through our platform.
        </p>

        <h2 className="text-xl font-semibold text-white mt-6 mb-2">12. Changes to Terms 🔄</h2>
        <p className="text-gray-400 mb-4">
          AushLink reserves the right to modify these terms at any time. Continued use of the platform implies acceptance of the updated terms.
        </p>

        <div className="mt-10 text-center">
          <Link to="/login" className="text-blue-500 underline hover:text-blue-300 transition">
            Back to Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TermsAndConditions;
