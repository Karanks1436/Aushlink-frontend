import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, UserCogIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Swal from 'sweetalert2';
import { FaHome, FaPills, FaSignOutAlt, FaStethoscope, FaSyringe, FaUser, FaUserAlt, FaVial, FaVials } from 'react-icons/fa';

export default function NavbarHome() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [userEmail, setUserEmail] = useState('');
  const [userRole, setUserRole] = useState('');

  useEffect(() => {
    const email = localStorage.getItem('email');
    const role = localStorage.getItem('userType');
    if (email) setUserEmail(email);
    if (role) setUserRole(role);
  }, []);

  const handleProfileClick = () => {
    setDropdownOpen(false);
    if (userRole === 'donor') navigate('/donor-dashboard');
    else if (userRole === 'needy') navigate('/needy-dashboard');
    else if (userRole === 'admin') navigate('/admin-profile-medibond');
    else alert('Unknown user role');
  };

  const handleLogout = () => {
    localStorage.clear();
    setUserEmail('');
    setUserRole('');
    setDropdownOpen(false);
   Swal.fire({
  toast: true,
  position: 'top-end',
  icon: 'success',
  title: 'Logged out successfully',
  showConfirmButton: false,
  timer: 2000,
  timerProgressBar: true,
  background: 'rgba(30, 30, 30, 0.9)',
  color: '#e0e0e0',
  iconColor: '#4ade80',
  customClass: {
    popup: 'glass-toast',
    title: 'custom-title',
  },
  didOpen: (toast) => {
    toast.addEventListener('mouseenter', Swal.stopTimer)
    toast.addEventListener('mouseleave', Swal.resumeTimer)
  },
});

    navigate('/');
  };

  const roleStyles = {
    donor: { bg: 'bg-green-700', hover: 'hover:text-green-300' },
    needy: { bg: 'bg-blue-700', hover: 'hover:text-blue-300' },
    admin: { bg: 'bg-zinc-800', hover: 'hover:text-yellow-400' },
    guest: { bg: 'bg-gradient-to-r from-purple-700 to-indigo-700', hover: 'hover:text-pink-300' },
  };

  const currentStyle = roleStyles[userRole] || roleStyles.guest;

  return (
    <motion.nav
      initial={{ y: 60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className={`fixed bottom-0 left-0 right-0 z-50 text-white ${currentStyle.bg} shadow-inner`}
    >
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo and Title */}
        <div className="flex items-center gap-2">
          <img
            src="AUSHLINKDARK.png"
            alt="Logo"
            className="w-10 h-10 rounded-full border border-white shadow"
          />
          <h1 className="text-lg font-bold tracking-tight">Aushlink</h1>
        </div>

        {/* Toggle Menu */}
        <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden text-white">
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-6">
          <Link to="/" className={`text-sm font-medium ${currentStyle.hover}`}><FaHome/>Home</Link>

          {userRole === 'donor' && (
            <>
              <Link to="/donor-availmedicine" className={`text-sm ${currentStyle.hover}`}><FaPills/> Upload Medicine</Link>
              <Link to="/donor-availequipment" className={`text-sm ${currentStyle.hover}`}><FaSyringe/>Upload Equipment</Link>
              <Link to="/medicine-list" className={`text-sm ${currentStyle.hover}`}><FaVial/>My Medicines</Link>
              <Link to="/equipment-list" className={`text-sm ${currentStyle.hover}`}><FaStethoscope/> My Equipments</Link>
            </>
          )}

          {userRole === 'needy' && (
            <>
              <Link to="/medicinesearch" className={`text-sm ${currentStyle.hover}`}><FaPills/> Medicines</Link>
              <Link to="/equipment-search" className={`text-sm ${currentStyle.hover}`}><FaVials/> Equipments</Link>
            </>
          )}

          {userRole === 'admin' && (
            <>
              <Link to="/admin-all-donors" className={`text-sm ${currentStyle.hover}`}>Donors</Link>
              <Link to="/admin-all-needies" className={`text-sm ${currentStyle.hover}`}>Needies</Link>
              <Link to="/admin-dashboard-medibond" className={`text-sm ${currentStyle.hover}`}>Dashboard</Link>
            </>
          )}
        </div>

        {/* Account Dropdown */}
        <div className="relative hidden md:block">
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className={`flex items-center gap-2 ${currentStyle.hover}`}
          >
            <UserCogIcon size={20} />
            <span className="text-sm font-semibold">
              {userEmail ? userEmail.split('@')[0] : 'Account'}
            </span>
          </button>

          <AnimatePresence>
            {dropdownOpen && (
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 5 }}
                className="absolute bottom-12 right-0 bg-white text-black rounded-lg shadow-lg py-2 w-44 z-50"
              >
                {userEmail ? (
                  <>
                    <button
                      onClick={handleProfileClick}
                      className="w-full text-left px-4 py-2 hover:bg-gray-100 text-sm"
                    >
                     <FaUser/> Profile
                    </button>
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 hover:bg-gray-100 text-sm text-red-600"
                    >
                    <FaSignOutAlt/>  Logout
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => navigate('/login')}
                    className="w-full text-left px-4 py-2 hover:bg-gray-100 text-sm"
                  >
                    Login
                  </button>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="md:hidden bg-black bg-opacity-80 px-4 pb-4 pt-2 text-sm space-y-2"
          >
            <Link to="/" onClick={() => setMenuOpen(false)} className={`${currentStyle.hover} block flex gap-1`}><FaHome/> Home</Link>
            {userRole === 'donor' && (
              <>
                <Link to="/donor-availmedicine" onClick={() => setMenuOpen(false)} className={`${currentStyle.hover} block flex gap-1`}><FaPills/>Upload Medicine</Link>
                <Link to="/donor-availequipment" onClick={() => setMenuOpen(false)} className={`${currentStyle.hover} block flex gap-1`}><FaVials/>Upload Equipment</Link>
              </>
            )}
            {userRole === 'needy' && (
              <>

                <Link to="/medicinesearch" onClick={() => setMenuOpen(false)} className={`${currentStyle.hover} block flex gap-1`}><FaPills/>Medicines</Link>
                <Link to="/equipment-search" onClick={() => setMenuOpen(false)} className={`${currentStyle.hover} block flex gap-1`}><FaVials/>Equipments</Link>
              </>
            )}
            {userRole === 'admin' && (
              <>
                <Link to="/admin-all-donors" onClick={() => setMenuOpen(false)} className={`${currentStyle.hover} block`}>Donors</Link>
                <Link to="/admin-all-needies" onClick={() => setMenuOpen(false)} className={`${currentStyle.hover} block`}>Needies</Link>
                <Link to="/admin-dashboard-medibond" onClick={() => setMenuOpen(false)} className={`${currentStyle.hover} block`}>Dashboard</Link>
              </>
            )}
            <div className="pt-2 border-t border-gray-700 mt-2">
              {userEmail ? (
                <>
                  <button onClick={handleProfileClick} className="flex gap-1 w-full text-left py-1 text-gray-300 hover:text-white"><FaUserAlt/> Profile</button>
                  <button onClick={handleLogout} className="flex gap-1 w-full text-left py-1 text-red-400 hover:text-red-600"><FaSignOutAlt/> Logout</button>
                </>
              ) : (
                <button onClick={() => navigate('/login')} className="block w-full text-left py-1 text-gray-300 hover:text-white">Login</button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
