import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Navbar from "./Navbar";
import {
  FaCar,
  FaTasks,
  FaUsers,
  FaChartLine,
  FaBullhorn,
  FaTrashAlt,
  FaMedkit,
  FaGlobe,
    FaComments,
  FaUserFriends,
  FaCalendarAlt,
  FaHospitalSymbol,
  FaQuoteLeft,
  // FaChartLine,
} from "react-icons/fa";
import NavbarHome from "./NavbarHome";

export default function Home() {
  const [userType, setUserType] = useState("");
  const [email, setemail] = useState(""); // NEW
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  
const testimonials = [
  {
    name: 'John Doe',
    title: 'Donor',
    quote: 'Helping others through Aushlink has been a life-changing experience.',
    highlight: 'Making a difference, one donation at a time.',
    color: 'bg-violet-600 text-violet-100',
    border: 'border-violet-600',
  },
  {
    name: 'Priya Sharma',
    title: 'Recipient',
    quote: 'I received the medicine I urgently needed—completely free.',
    highlight: 'Grateful for timely support!',
    color: 'bg-pink-600 text-pink-100',
    border: 'border-pink-600',
  },
  {
    name: 'Arun Mehta',
    title: 'Volunteer',
    quote: 'Being part of the community effort is deeply fulfilling.',
    highlight: 'Serving with heart and purpose.',
    color: 'bg-red-600 text-red-100',
    border: 'border-red-600',
  },
];

const infographicItems = [
  // 🧑‍⚕️ DONOR SERVICES
  {
    icon: <FaMedkit />,
    desc: "Donate unused medicines securely",
    color: "#8b5cf6", // violet
  },
  {
    icon: <FaTasks />,
    desc: "Manage and track your donations",
    color: "#f59e0b", // amber
  },
  {
    icon: <FaChartLine />,
    desc: "View donation impact stats",
    color: "#60a5fa", // light blue
  },
  {
    icon: <FaBullhorn />,
    desc: "Join awareness campaigns",
    color: "#ec4899", // pink
  },
  {
    icon: <FaTrashAlt />,
    desc: "Request safe medicine disposal",
    color: "#ef4444", // red
  },

  // 🧑‍🦽 NEEDY SERVICES
  {
    icon: <FaGlobe />,
    desc: "Search available medicines nearby",
    color: "#14b8a6", // teal
  },
  {
    icon: <FaTasks />,
    desc: "Request medicines with one click",
    color: "#10b981", // green
  },
  {
    icon: <FaUsers />,
    desc: "Connect with donor community",
    color: "#3b82f6", // blue
  },
  {
    icon: <FaChartLine />,
    desc: "Track request status and history",
    color: "#f97316", // orange
  },
  {
    icon: <FaCar />,
    desc: "Access transportation for urgent needs",
    color: "#fbbf24", // yellow
  },
];



  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const storedType = localStorage.getItem("userType");
    const email = localStorage.getItem("email");

    if (storedType === "admin" || storedType === "donor") {
      setUserType(storedType);
    }

    if (email) {
      setemail(email);
      setIsLoggedIn(true);
    }
  }, []);

  const containerStyle = {
    padding: "20px",
    color: "#fff",
    backgroundColor: "#111827",
    fontFamily: "Poppins, sans-serif",
    marginLeft: userType ? "200px" : "0px",
    transition: "margin-left 0.3s ease",
  };

  const sectionStyle = {
    marginBottom: "60px",
  };

  const sectionTitle = {
    fontSize: "2.5rem",
    fontWeight: "bold",
    marginBottom: "20px",
    textAlign: "center",
    color: "#ffffff",
  };

  const sectionText = {
    fontSize: "1.1rem",
    textAlign: "center",
    maxWidth: "800px",
    margin: "0 auto",
    color: "#e5e7eb",
  };

  const cardStyle = {
    backgroundColor: "#1f2937",
    padding: "20px",
    borderRadius: "16px",
    color: "#fff",
    boxShadow: "0 6px 20px rgba(0,0,0,0.3)",
    margin: "15px",
    flex: "1 1 300px",
  };

  const grid = {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "20px",
  };
const items = [
  {
    number: "01",
    label: "Donor",
    title: "Register and Login as Donor",
    icon: <FaComments className="text-yellow-400" size={24} />,
    borderColor: "border-r-yellow-400",
  },
   {
    number: "01",
    label: "Needy",
    title: "Register and Login as Needy",
    icon: <FaComments className="text-yellow-400" size={24} />,
    borderColor: "border-r-yellow-400",
  },
  {
    number: "02",
    label: "Donor",
    title: "Verify Details",
    icon: <FaUserFriends className="text-indigo-400" size={24} />,
    borderColor: "border-r-indigo-400",
  },
  {
    number: "02",
    label: "Needy",
    title: "Verify Details ",
    icon: <FaCalendarAlt className="text-green-400" size={24} />,
    borderColor: "border-r-green-400",
  },
  {
    number: "03",
    label: "Needy",
    title: "Request and Verify",
    icon: <FaHospitalSymbol className="text-cyan-400" size={24} />,
    borderColor: "border-r-cyan-400",
  },
  {
    number: "03",
    label: "Donor",
    title: "Upload Medicines or Equipments",
    icon: <FaHospitalSymbol className="text-cyan-400" size={24} />,
    borderColor: "border-r-cyan-400",
  },
  {
    number: "04",
    label: "All",
    title: "Track and Receive Updates",
    icon: <FaChartLine className="text-blue-400" size={24} />,
    borderColor: "border-r-blue-400",
  },
];

  const donorSteps = items.filter((item) => item.label === "Donor" || item.label === "All");
  const needySteps = items.filter((item) => item.label === "Needy" || item.label === "All");

   const [menuOpen, setMenuOpen] = useState(false);
  return (
    <>
      {/* {isLoggedIn && <Navbar />} */}
      <div >
        <div
          className=" text-white bg-cover bg-center relative"
          style={{
            backgroundImage: "url('/landing-bg.png')",
          }}
        >
          {/* Overlay */}
          <div className="absolute inset-0 bg-black bg-opacity-70 z-0" />

          {/* Top Navbar */}
          {/* Show custom Navbar if logged in; otherwise show landing nav */}
{isLoggedIn ? (
  <>
    <NavbarHome />
    
  </>
) : (
 <nav className="relative z-10 p-6 px-8 text-sm font-semibold text-white bg-black">
      {/* Desktop Menu */}
      <div className="hidden md:flex justify-end gap-8 pr-4">
        <a href="#services" className="hover:text-blue-400">Service</a>
        <a href="#about" className="hover:text-blue-400">About Us</a>
        <a href="#contact" className="hover:text-blue-400">Contact</a>
        <a href="/login" className="hover:text-blue-400">Login</a>
        <a
          href="/signup"
          className="border border-white px-4 py-1 rounded hover:bg-white hover:text-black transition"
        >
          Signup
        </a>
      </div>

      {/* Hamburger Button (Mobile only) */}
      <div className="flex md:hidden justify-end">
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-white focus:outline-none"
          aria-label="Toggle menu"
        >
          {/* Hamburger Icon */}
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d={menuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
            />
          </svg>
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="mt-4 flex flex-col gap-4 md:hidden text-right pr-2">
          <a href="#services" className="hover:text-blue-400">Service</a>
          <a href="#about" className="hover:text-blue-400">About Us</a>
          <a href="#contact" className="hover:text-blue-400">Contact</a>
          <a href="/login" className="hover:text-blue-400">Login</a>
          <a
            href="/signup"
            className="border border-white px-4 py-1 rounded hover:bg-white hover:text-black transition"
          >
            Signup
          </a>
        </div>
      )}
    </nav>
)}

          {/* Main Content */}
          <div className="relative z-10 flex flex-col md:flex-row justify-between items-center px-12 py-24">
            {/* Left Section */}
            <div className="max-w-lg space-y-4">
              <h2 className="text-3xl font-semibold">
                AushLink
                <br />
                <span className="text-blue-300 text-lg">Donate Medicines save lives</span>
              </h2>
              <p className="text-sm leading-relaxed text-gray-300">
                Aushlink is a modern medicine donation and distribution platform designed to bridge the gap between donors and those in need. Whether you are an individual donor, a healthcare provider, or a charitable organization, Aushlink provides a seamless, secure, and transparent solution to contribute unused or surplus medicines. With features like user role-based dashboards, secure uploads, real-time inventory, and tracking, Aushlink ensures that life-saving medicines reach the right hands at the right time — responsibly and efficiently.
<br />
              </p>
             <h1> <span className="text-blue-800">|</span>  Empowering communities, one medicine at a time.</h1>
            </div>

          {/* Right Section */}
<div className="mt-12 md:mt-0 flex flex-col items-end text-right">
  <div className="w-80  rounded-tl-[3rem] overflow-hidden shadow-xl transform hover:scale-105 transition duration-500">
    <img
      src="AUSHLINKDARK.png"
      alt="Aushlink Logo"
      className="w-full h-auto object-cover"
    />
  </div>


</div>

          </div>

          
        </div>

 

{/* Our Services */}
<motion.section
  id="services"
  style={{ backgroundColor: "#000000", color: "#ffffff", padding: "3rem 1rem", marginLeft: "0", transition: "margin 0.3s ease" }}
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.9 }}
>
 <section id="services"
      style={{
        backgroundColor: "#000000",
        color: "#ffffff",
        padding: "3rem 1rem",
        // minHeight: "100vh",
        marginLeft: "0",
        transition: "margin 0.3s ease",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          fontSize: "2rem",
          marginBottom: "2rem",
          color: "#38bdf8",
        }}
      >
        OUR SERVICES
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "1.5rem",
        }}
      >
        {infographicItems.map((item, index) => (
          <div
            key={index}
            style={{
              backgroundColor: "#111827",
              borderRadius: "1rem",
              padding: "1.5rem",
              display: "flex",
              alignItems: "center",
              boxShadow: "0 4px 12px rgba(0,0,0,0.5)",
              gap: "1rem",
              transition: "transform 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            <div
              style={{
                backgroundColor: item.color,
                borderRadius: "50%",
                padding: "0.8rem",
                color: "#fff",
                fontSize: "1.5rem",
              }}
            >
              {item.icon}
            </div>
            <div>
              <h3
                style={{
                  fontSize: "1.2rem",
                  fontWeight: "bold",
                  marginBottom: "0.2rem",
                }}
              >
                {item.label}
              </h3>
              <p style={{ fontSize: "0.95rem", color: "#d1d5db" }}>{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
    </motion.section>

        {/* Features Section */}
        <motion.div
  className="bg-black px-4 py-10 text-white"
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.9 }}
>
        <div className="bg-black px-4 py-10 text-white">
      <h2 className="text-3xl text-center font-bold text-cyan-400 mb-10">HOW IT WORKS</h2>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Donor Column */}
        <div className="w-full md:w-1/2">
          <h3 className="text-xl font-semibold mb-4 text-yellow-400 text-center md:text-left">
            For Donors
          </h3>
          <div className="flex flex-col items-center">
            {donorSteps.map((item, idx) => (
              <div
                key={idx}
                className={`w-full max-w-xl flex justify-between items-center bg-[#1e1e2f] text-white rounded-r-2xl shadow-xl mb-4 px-6 py-4 border-r-8 ${item.borderColor}`}
              >
                <div className="flex items-center space-x-4">
                  <div className="text-white text-lg font-bold bg-gray-800 rounded-full h-10 w-10 flex items-center justify-center">
                    {item.number}
                  </div>
                  <div>
                    <div className="text-sm text-gray-400">{item.label}</div>
                    <div className="text-lg font-semibold">{item.title}</div>
                  </div>
                </div>
                <div>{item.icon}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Needy Column */}
        <div className="w-full md:w-1/2">
          <h3 className="text-xl font-semibold mb-4 text-green-400 text-center md:text-left">
            For Needy
          </h3>
          <div className="flex flex-col items-center">
            {needySteps.map((item, idx) => (
              <div
                key={idx}
                className={`w-full max-w-xl flex justify-between items-center bg-[#1e1e2f] text-white rounded-r-2xl shadow-xl mb-4 px-6 py-4 border-r-8 ${item.borderColor}`}
              >
                <div className="flex items-center space-x-4">
                  <div className="text-white text-lg font-bold bg-gray-800 rounded-full h-10 w-10 flex items-center justify-center">
                    {item.number}
                  </div>
                  <div>
                    <div className="text-sm text-gray-400">{item.label}</div>
                    <div className="text-lg font-semibold">{item.title}</div>
                  </div>
                </div>
                <div>{item.icon}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
    </motion.div>


    {/* Our Impact */}
    <motion.section
  style={{ backgroundColor: "#000000", color: "#ffffff", padding: "3rem 1rem", marginLeft: "0", transition: "margin 0.3s ease" }}
  initial={{ opacity: 0, scale: 0.95 }}
  whileInView={{ opacity: 1, scale: 1 }}
  viewport={{ once: true }}
  transition={{ duration: 0.9 }}
>
       <section
  style={{
    backgroundColor: "#000000",
    color: "#ffffff",
    padding: "3rem 1rem",
    // minHeight: "100vh",
    marginLeft: "0",
    transition: "margin 0.3s ease",
  }}
>
  <h2
    style={{
      textAlign: "center",
      fontSize: "2.5rem",
      fontWeight: "bold",
      color: "#38bdf8",
      marginBottom: "2rem",
      letterSpacing: "1px",
    }}
  >
    Our Impact
  </h2>

  <div
    style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
      gap: "2rem",
      justifyItems: "center",
      alignItems: "stretch",
    }}
  >
    {/* Card 1 */}
    <div
      style={{
        backgroundColor: "#111827",
        borderRadius: "1.5rem",
        padding: "2rem",
        boxShadow: "0 6px 15px rgba(0,0,0,0.6)",
        textAlign: "center",
        transition: "transform 0.3s ease",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.03)")}
      onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
    >
      <h3 style={{ fontSize: "1.8rem", color: "#facc15", marginBottom: "0.8rem" }}>
        10,000+ Medicines Donated
      </h3>
      <p style={{ color: "#d1d5db", fontSize: "1rem", lineHeight: "1.6" }}>
        From life-saving antibiotics to chronic care drugs, every donation supports recovery and relief.
      </p>
    </div>

    {/* Card 2 */}
    <div
      style={{
        backgroundColor: "#111827",
        borderRadius: "1.5rem",
        padding: "2rem",
        boxShadow: "0 6px 15px rgba(0,0,0,0.6)",
        textAlign: "center",
        transition: "transform 0.3s ease",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.03)")}
      onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
    >
      <h3 style={{ fontSize: "1.8rem", color: "#34d399", marginBottom: "0.8rem" }}>
        5,000+ Families Connected
      </h3>
      <p style={{ color: "#d1d5db", fontSize: "1rem", lineHeight: "1.6" }}>
        We’ve helped bridge the gap between surplus and scarcity—connecting hearts and healing homes.
      </p>
    </div>

    {/* Card 3 */}
    <div
      style={{
        backgroundColor: "#111827",
        borderRadius: "1.5rem",
        padding: "2rem",
        boxShadow: "0 6px 15px rgba(0,0,0,0.6)",
        textAlign: "center",
        transition: "transform 0.3s ease",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.03)")}
      onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
    >
      <h3 style={{ fontSize: "1.8rem", color: "#60a5fa", marginBottom: "0.8rem" }}>
        3,500+ Lives Impacted
      </h3>
      <p style={{ color: "#d1d5db", fontSize: "1rem", lineHeight: "1.6" }}>
        Through verified matches and timely deliveries, lives were not just helped—they were saved.
      </p>
    </div>
  </div>
</section>
</motion.section>

       
        {/* About the Developer Section */}
        <motion.section
  className="bg-black text-white py-20 px-4 md:px-16"
  id="about"
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.9 }}
>
         <section className="bg-black  text-white py-20 px-4 md:px-16" id="about">
      <div className="text-center ">
        <h4 className="text-gray-400 tracking-widest uppercase mb-2">About</h4>
       
      </div>

      <center className="grid grid-cols-2  gap-8 justify-center place-items-center">

        {/* Card 1 */}
        <div className="bg-zinc-900 rounded-2xl p-6 shadow-xl hover:shadow-indigo-500/20 transition-all">
          <img
            src="/Karan.jpeg"
            alt="Karan Kumar"
            className="rounded-2xl h-56 w-full object-contain mb-4"
          />
          <p className="text-sm text-gray-500">Full Stack Web Developer</p>
          <h4 className="text-xl font-semibold mt-2 mb-1">Karan Kumar</h4>
          <p className="text-gray-400 text-sm">
              Expert in building responsive, secure, and scalable web applications using the MERN stack and modern DevOps tools.
          </p>
        </div>

        {/* Card 2 */}
        <div className="bg-zinc-900 rounded-2xl p-6 shadow-xl hover:shadow-indigo-500/20 transition-all">
          <img
            src="/RajeshSir.jpeg"
            alt="Rajesh Bansal"
            className="rounded-3xl h-56 w-full object-contain mb-4"
          />
          <p className="text-sm text-gray-500">Project Mentor</p>
          <p className="text-sm text-gray-500">Author of Real Java</p>

          <h4 className="text-xl font-semibold mt-2 mb-1">Mr.Rajesh Bansal</h4>
          <h6 className=" font-semibold mt-2 mb-1"></h6>

          <p className="text-gray-400 text-sm">
          Project Mentor guiding the development of Aushlink with technical expertise and real-world insight.
          </p>
        </div>

       
      </center>
    </section>
    </motion.section>


<motion.section
  className="flex flex-col md:flex-row bg-black text-white min-h-screen"
  id="contact"
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.9 }}
>
    <section className="flex flex-col md:flex-row bg-black text-white min-h-screen" id="contact">
      {/* Left: Contact Info + Form */}
      <div className="w-full md:w-1/2 p-8 md:p-16 space-y-10">
        <div>
         <h2 className="text-3xl md:text-4xl font-bold mb-4">
  Get in Touch
</h2>
<p className="text-gray-400 text-sm">
  Reach out to us with any questions, concerns, or ideas. We're here to listen and help.
</p>

        </div>

        {/* Info Icons */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
          <div>
            <div className="text-xl font-bold">📍</div>
            <p className="text-sm text-gray-300">Ganesh Nagar, Bathinda, India</p>
          </div>
          <div>
            <div className="text-xl font-bold">📞</div>
            <p className="text-sm text-gray-300">+90 90414 29065</p>
          </div>
          <div>
            <div className="text-xl font-bold">📧</div>
            <p className="text-sm text-gray-300">karanksxxx@gmail.com</p>
          </div>
        </div>

        {/* Contact Form */}
        <form
          className="space-y-4"
          action="mailto:karanksxxx@gmail.com"
          method="POST"
          encType="text/plain"
        >
          <div className="flex gap-4">
            <input
              type="text"
              name="Name"
              placeholder="Name"
              className="w-1/2 p-2 bg-zinc-800 text-white rounded outline-none"
              required
            />
            <input
              type="email"
              name="Email"
              placeholder="Email"
              className="w-1/2 p-2 bg-zinc-800 text-white rounded outline-none"
              required
            />
          </div>
          <textarea
            name="Message"
            placeholder="Message"
            rows="4"
            className="w-full p-2 bg-zinc-800 text-white rounded outline-none resize-none"
            required
          ></textarea>
          <button
            type="submit"
            className="bg-white text-black font-semibold px-6 py-2 rounded hover:bg-gray-300 transition"
          >
            Send
          </button>
        </form>
      </div>

      {/* Right: Map */}
      <div className="w-full md:w-1/2">
        <iframe
          title="map"
          className="w-full h-full grayscale contrast-125 opacity-90"
          src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d958.7009145065123!2d74.94073629794336!3d30.220032820759112!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1753788402168!5m2!1sen!2sin"
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </div>
    </section>
    </motion.section>
  

        {/* Testimonials */}
        <div className="flex flex-wrap justify-center gap-6  p-6 bg-black">
      {testimonials.map((t, idx) => (
        <div
          key={idx}
          className={`flex flex-col md:flex-row w-full md:w-[300px] rounded-xl shadow-lg mt-8 overflow-hidden bg-gray-900 ${t.border}`}
        >
          <div className={`w-full md:w-1/4 flex items-center justify-center py-6 ${t.color}`}>
            <div className="bg-white rounded-full p-4">
              <FaQuoteLeft size={24} className={`${t.color.split(' ')[1]}`} />
            </div>
          </div>

          <div className="p-4 text-white flex-1">
            <h3 className="text-lg font-semibold">{t.name}</h3>
            <p className="text-sm text-gray-400">{t.title}</p>
            <p className="mt-3 italic text-sm">{t.highlight}</p>
            <p className="text-sm mt-2 text-gray-700">{t.quote}</p>
           <div className="flex justify-end mt-4">
  <img src="AUSHLINK.png" alt="Aushlink Logo" className="w-10 h-auto rounded-full" />
</div>

          </div>
        </div>
      ))}
    </div>

       {/* FAQ Section */}
       <motion.section
  style={{ padding: "60px 20px", backgroundColor: "#000", color: "#fff", marginLeft: "0px" }}
  initial={{ opacity: 0 }}
  whileInView={{ opacity: 1 }}
  viewport={{ once: true }}
  transition={{ duration: 0.9 }}
>
<section
  style={{
    padding: "60px 20px",
    backgroundColor: "#000", // pure black
    color: "#fff",
    marginLeft: "0px",
  }}
>
  <h2
    style={{
      fontSize: "32px",
      fontWeight: "bold",
      textAlign: "center",
      marginBottom: "40px",
    }}
  >
    Frequently Asked Questions
  </h2>

  <div
    style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
      gap: "24px",
      maxWidth: "900px",
      margin: "0 auto",
    }}
  >
    <div
      style={{
        backgroundColor: "#111", // deep blackish card
        padding: "24px",
        borderRadius: "12px",
        boxShadow: "0 0 10px rgba(255,255,255,0.05)",
        border: "1px solid #222",
        transition: "transform 0.3s ease",
      }}
    >
      <h4 style={{ fontSize: "20px", marginBottom: "10px", color: "#0ea5e9" }}>
        Is Aushlink free to use?
      </h4>
      <p style={{ fontSize: "16px", lineHeight: "1.6", color: "#d1d5db" }}>
        Yes, Aushlink is completely free for donors and recipients.
      </p>
    </div>

    <div
      style={{
        backgroundColor: "#111",
        padding: "24px",
        borderRadius: "12px",
        boxShadow: "0 0 10px rgba(255,255,255,0.05)",
        border: "1px solid #222",
        transition: "transform 0.3s ease",
      }}
    >
      <h4 style={{ fontSize: "20px", marginBottom: "10px", color: "#0ea5e9" }}>
        Who reviews medicine donations?
      </h4>
      <p style={{ fontSize: "16px", lineHeight: "1.6", color: "#d1d5db" }}>
        Our admins verify every upload for safety and legitimacy.
      </p>
    </div>
  </div>
</section>
</motion.section>

{/* Call to Action */}
<motion.section
  style={{ padding: "60px 20px", backgroundColor: "#000", color: "#fff", textAlign: "center", marginLeft: "0px" }}
  initial={{ opacity: 0, scale: 0.95 }}
  whileInView={{ opacity: 1, scale: 1 }}
  viewport={{ once: true }}
  transition={{ duration: 0.9 }}
>
<section
  style={{
    padding: "60px 20px",
    backgroundColor: "#000",
    color: "#fff",
    textAlign: "center",
    marginLeft:"0px",
  }}
>
  <h2
    style={{
      fontSize: "32px",
      fontWeight: "bold",
      marginBottom: "20px",
    }}
  >
    Ready to Make a Difference?
  </h2>

  <a href="/signup">
    <button
      style={{
        backgroundColor: "#0ea5e9",
        color: "#000",
        padding: "16px 36px",
        fontSize: "18px",
        fontWeight: "600",
        borderRadius: "10px",
        border: "none",
        cursor: "pointer",
        transition: "all 0.3s ease",
      }}
      onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#38bdf8")}
      onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#0ea5e9")}
    >
      Join Aushlink Today
    </button>
  </a>
</section>
</motion.section>

      </div>
    </>
  );
}
