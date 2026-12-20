import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { CiPlay1 } from "react-icons/ci";
import { FaChevronDown } from "react-icons/fa6";
import "./style/HeroSection.css";
import campus from "../../assets/images/campus.webp";
import { useNavigate } from "react-router-dom";

export function HeroSection() {
  const [isMobile, setIsMobile] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);
  return (
    <section className="hero">

      <div className="background-wrapper">
        <img
          src={campus}
          alt="College Campus"
          className="background-image"
        />
      </div>

      {/* Animated Background Shapes */}
      <div className="hero-bg">
        <motion.div
          className="bg-shape shape-1"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="bg-shape shape-2"
          animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="hero-container">
        <div className="hero-grid">

          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="hero-left"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="badge"
            >
              🎓 Next-Gen Attendance System
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="hero-title"
            >
              Smart Attendance.
              <span className="highlight"> Zero Proxy.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="hero-subtitle"
            >
              Secure QR-based attendance system for modern colleges.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="hero-buttons"
            >
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(198,40,40,0.3)" }}
                whileTap={{ scale: 0.98 }}
                className="btn-primary"
                onClick={() => navigate("/register")}
              >
                Get Started
              </motion.button>

              {/* <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="btn-secondary"
              >
                <CiPlay1 size={18} />
                Watch Demo
              </motion.button> */}
            </motion.div>
          </motion.div>

          {/* Right Mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="hero-right"
          >
            <div className="phone-wrapper">

              {/* Pulse Ring (behind phone) */}
              <motion.div
                className="pulse-ring-wrapper"
                animate={
                  isMobile
                    ? {}
                    : { scale: [1, 1.7, 1], opacity: [0.5, 0, 0.5] }
                }
                transition={
                  isMobile
                    ? {}
                    : { duration: 3, repeat: Infinity, ease: "easeInOut" }
                }
              >
                <div className="pulse-ring" />
              </motion.div>

              {/* Phone */}
              <motion.div
                animate={isMobile ? {} : { y: [0, -10, 0] }}
                transition={isMobile ? {} : { duration: 3, repeat: Infinity }}
                className="phone"
              >
                <div className="phone-screen">

                  {/* Status Bar */}
                  <div className="status-bar">
                    <span>9:41</span>
                    <span>100%</span>
                  </div>

                  {/* Screen Content */}
                  <div className="screen-content">

                    <motion.div
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="qr-box"
                    >
                      <div className="qr-grid">
                        {Array.from({ length: 9 }).map((_, i) => (
                          <motion.div
                            key={i}
                            className="qr-cell"
                            animate={{ opacity: [0.3, 1, 0.3] }}
                            transition={{
                              duration: 2,
                              delay: i * 0.1,
                              repeat: Infinity,
                            }}
                          />
                        ))}
                      </div>
                    </motion.div>

                    <p className="scan-title">Scan to Mark</p>
                    <p className="scan-sub">Attendance</p>

                  </div>
                </div>

                {/* Notch */}
                <div className="notch" />
              </motion.div>

            </div>
          </motion.div>


        </div>

      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="scroll-indicator"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span>Scroll Down</span>
        <FaChevronDown size={22} />
      </motion.div>

    </section>
  );
}