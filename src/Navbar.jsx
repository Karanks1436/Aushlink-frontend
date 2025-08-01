import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, UserCogIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaHandHoldingHeart, FaHome, FaPills, FaSignOutAlt, FaStethoscope, FaSyringe, FaTachometerAlt, FaTools, FaUser, FaUserInjured, FaVial, FaVials } from 'react-icons/fa';
import Swal from 'sweetalert2';

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [userEmail, setUserEmail] = useState('');
  const [userRole, setUserRole] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const email = localStorage.getItem('email');
    const role = localStorage.getItem('userType');
    if (email) setUserEmail(email);
    if (role) setUserRole(role);
  }, [location]);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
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
  title: 'See you soon 👋',
  html: '<b>You have been logged out</b>',
  icon: 'success',
  showConfirmButton: true,
  confirmButtonText: 'Okay',
  confirmButtonColor: '#6366f1',
  background: 'rgba(22, 22, 29, 0.9)',
  color: '#e2e8f0',
  iconColor: '#34d399',
  customClass: {
    popup: 'logout-popup-glass',
    confirmButton: 'logout-confirm-btn',
    title: 'logout-title-text',
    htmlContainer: 'logout-html-message',
  },
  allowOutsideClick: true,
  backdrop: `
    rgba(0, 0, 0, 0.7)
    center center
    no-repeat
  `,
});

    navigate('/');
  };

  const navLinks = {
    donor: [
      { to: '/donor-availmedicine', label: 'Upload Medicine',icon: <FaPills  />  },
      { to: '/donor-availequipment', label: 'Upload Equipment',icon: <FaSyringe />  },
      { to: '/medicine-list', label: 'Uploaded Medicines',icon: <FaVial />  },
      { to: '/equipment-list', label: 'Uploaded Equipments',icon: <FaStethoscope />  },
    ],
    needy: [
      { to: '/medicinesearch', label: 'Medicines',icon: <FaPills /> },
      { to: '/equipment-search', label: 'Equipments',icon: <FaVials /> },
    ],
    admin: [
      { to: '/admin-all-donors', label: 'Donors',  icon: <FaHandHoldingHeart /> },
      { to: '/admin-all-needies', label: 'Needies',  icon: <FaUserInjured  /> },
      { to: '/admin-dashboard-medibond', label: 'Dashboard', icon:<FaTachometerAlt /> },
    ],
  };

  const roleStyles = {
    donor: 'bg-green-700',
    needy: 'bg-blue-600',
    admin: 'bg-gray-900',
    guest: 'bg-indigo-700',
  };

  const bgColor = roleStyles[userRole] || roleStyles.guest;

  const renderSidebar = () => (
    <AnimatePresence>
      {(sidebarOpen || !isMobile) && (
       <motion.div
  initial={{ x: -260 }}
  animate={{ x: 0 }}
  exit={{ x: -260 }}
  transition={{ duration: 0.3 }}
  className="fixed top-0 left-0 h-full w-50 bg-gradient-to-br from-black/60 to-gray-800/40 backdrop-blur-lg border-r border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.5)] p-4 z-50 rounded-tr-3xl rounded-br-3xl"
>
  {/* Close button for mobile */}
  {isMobile && (
    <button
      className="mb-4 text-white hover:text-red-300 transition-transform transform hover:scale-110"
      onClick={() => setSidebarOpen(false)}
    >
      <X size={26} />
    </button>
  )}

  {/* Logo and title */}
  <div className="mb-8 flex items-center gap-3 border-b border-white/10 pb-4">
    <div className="relative">
      <img
        src="AUSHLINKDARK.png"
        className="w-12 h-12 rounded-full object-cover ring-2 ring-white/20 shadow-md"
        alt="Logo"
      />
    </div>
    <h1 className="text-xl font-bold text-white tracking-wide">Aushlink</h1>
  </div>
{/* User Email */}
{userEmail && (
  <p className="text-white text-sm mb-6 px-1 opacity-80 truncate">
    {userEmail}
<hr />
  </p>
)}

  {/* Navigation */}
  <nav className="flex flex-col gap-4">
   <Link
  to="/"
  className="flex items-center gap-2 text-white hover:text-yellow-300 transition-all duration-200 hover:translate-x-1"
  onClick={() => setSidebarOpen(false)}
>
  <FaHome size={18} />
  <span>Home</span>
</Link>
    {navLinks[userRole]?.map((link) => (
      <Link
  key={link.to}
  to={link.to}
  onClick={() => setSidebarOpen(false)}
  className="flex items-center gap-2 hover:text-yellow-300 transition-all duration-200 hover:translate-x-1"
>
  <span className="text-lg">{link.icon}</span>
  <span>{link.label}</span>
</Link>

    ))}
    <button
    onClick={handleProfileClick}
    className="flex items-center gap-2 text-left text-white hover:text-yellow-400 transition-all duration-200 hover:translate-x-1"
  >
    <FaUser />
    <span>Profile</span>
  </button>

  <button
    onClick={handleLogout}
    className="flex items-center gap-2 text-left text-red-300 hover:text-red-500 transition-all duration-200 hover:translate-x-1"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="w-4 h-4"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a2 2 0 01-2 2H6a2 2 0 01-2-2V7a2 2 0 012-2h5a2 2 0 012 2v1" />
    </svg>
    <span>Logout</span>
  </button>
  </nav>
</motion.div>

      )}
    </AnimatePresence>
  );

  const renderMobileToggle = () => (
    (userRole === 'donor' || userRole === 'admin' ) && isMobile && (
      <button onClick={() => setSidebarOpen(true)} className={`fixed top-4 left-4 z-50 text-white ${bgColor} p-2 rounded-md`}>
        <Menu size={24} />
      </button>
    )
  );

  const renderBottomNavbar = () => (
  <div className={`fixed bottom-0 left-0 right-0 ${bgColor} text-white flex justify-around items-center p-3 shadow-inner z-50`}>
    <Link to="/" className="text-sm flex flex-col items-center hover:text-yellow-300">
      <FaHome className="text-lg" />
      <span>Home</span>
    </Link>

    {/* Needy Links */}
    {navLinks.needy.map((link) => (
      <Link key={link.to} to={link.to} className="text-sm flex flex-col items-center hover:text-yellow-300">
        {link.icon} {/* <-- Make sure `icon` exists in each link object */}
        <span>{link.label}</span>
      </Link>
    ))}

    {/* Profile */}
    <button onClick={handleProfileClick} className="text-sm flex flex-col items-center hover:text-yellow-300">
      <FaUser className="text-lg" />
      <span>Profile</span>
    </button>

    {/* Logout */}
    <button onClick={handleLogout} className="text-sm flex flex-col items-center text-red-300 hover:text-red-500">
      <FaSignOutAlt className="text-lg" />
      <span>Logout</span>
    </button>
  </div>
  );

  return (
    <>
      {/* Hamburger for donor/admin */}
      {renderMobileToggle()}

      {/* Sidebar (animated) */}
      {(userRole === 'donor' || userRole === 'admin') && renderSidebar()}

      {/* Bottom navbar for needy */}
      {userRole === 'needy' && renderBottomNavbar()}

      {/* Fallback top navbar for guest */}
      {!userRole && (
        <motion.nav
          initial={{ y: -60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.4 }}
          className={`sticky top-0 z-50 ${bgColor} text-white p-4 shadow rounded-b-2xl`}
        >
          <div className="flex justify-between items-center max-w-7xl mx-auto">
            <div className="flex items-center gap-3">
              <img src="AUSHLINK.png" className="w-12 h-12 rounded-full object-cover" alt="Logo" />
              <h1 className="text-2xl font-bold">Aushlink</h1>
            </div>
            <Link to="/login" className="text-sm hover:text-yellow-300">Login</Link>
          </div>
        </motion.nav>
      )}
    </>
  );
}


