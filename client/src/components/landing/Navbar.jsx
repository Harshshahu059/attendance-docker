import { motion } from "motion/react";
import { FiMenu } from "react-icons/fi";
import { FiX } from "react-icons/fi";
import { useState } from "react";
import "./style/Navbar.css";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className="landing-navbar"
    >
      <div className="landing-nav-container">
        <div className="landing-nav-inner">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="landing-logo"
          >
            <div className="landing-logo-icon">
              <span>P</span>
            </div>
            <span className="landing-logo-text">Presentra</span>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="landing-nav-links">
            <a href="#features">Features</a>
            <a href="#how-it-works">How It Works</a>
            <a href="#dashboard">Dashboard</a>
            <a href="#feedback">Feedback</a>
          </div>

          {/* Desktop CTA */}
          <div className="landing-nav-cta" >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="landing-signin-btn"
              onClick={()=>navigate("/login")}
            >
              Sign In
            </motion.button>

            <motion.button
              whileHover={{
                scale: 1.05,
                boxShadow: "0 10px 30px rgba(198, 40, 40, 0.3)"
              }}
              whileTap={{ scale: 0.98 }}
              className="landing-primary-btn"
              onClick={()=>navigate("/register")}  
            >
              Get Started
            </motion.button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="landing-menu-btn"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>

        <div className={`landing-mobile-menu ${isOpen ? "active" : ""}`}>
          <a href="#features" onClick={() => setIsOpen(false)}>Features</a>
          <a href="#how-it-works" onClick={() => setIsOpen(false)}>How It Works</a>
          <a href="#dashboard" onClick={() => setIsOpen(false)}>Dashboard</a>
          <a href="#feedback" onClick={() => setIsOpen(false)}>Feedback</a>

          <div className="landing-mobile-cta">
            <button className="landing-signin-btn" onClick={()=>navigate("/login")}>Sign In</button>
            <button className="landing-primary-btn" onClick={()=>navigate("/register")}>Get Started</button>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}


export default Navbar;