import { motion } from "motion/react";
import { FiSmartphone } from "react-icons/fi";
import { LuScanLine } from "react-icons/lu";
import { FiCheckCircle } from "react-icons/fi";
import { useEffect, useRef, useState } from "react";
import "./style/HowItWorksSection.css";
import { useNavigate } from "react-router-dom";


const steps = [
  {
    icon: FiSmartphone,
    title: "Faculty Generates QR",
    description:
      "Teacher creates a unique QR code for the class session with just one click.",
    },
    {
      icon: LuScanLine,
      title: "Students Scan",
      description:
      "Students scan the code using their mobile devices within the classroom.",
  },
  {
    icon: FiCheckCircle,
    title: "Recorded Instantly",
    description:
      "Attendance is automatically recorded in real-time with complete accuracy.",
  },
];

export function HowItWorksSection() {
  const [progress, setProgress] = useState(0);
  const [isInView, setIsInView] = useState(false);
  const ref = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setIsInView(true),
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isInView) {
      const timer = setTimeout(() => setProgress(100), 500);
      return () => clearTimeout(timer);
    }
  }, [isInView]);

  return (
    <section id="how-it-works" className="how-section">
      <div className="how-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="how-header"
        >
          <span className="how-badge">🎯 Simple Process</span>
          <h2>How It Works</h2>
          <p>Three simple steps to revolutionize your attendance system</p>
        </motion.div>

        <div ref={ref} className="timeline">
          {/* Desktop Progress Line */}
          <div className="progress-line">
            <motion.div
              className="progress-fill"
              initial={{ width: "0%" }}
              animate={{ width: isInView ? `${progress}%` : "0%" }}
              transition={{ duration: 2 }}
            />
          </div>

          <div className="steps-grid">
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="step-card"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.2 + 0.3 }}
                    viewport={{ once: true }}
                    className="icon-wrapper"
                  >
                    <div className="icon-ring" />
                    <div className="icon-circle">
                      <Icon size={48} color="white" strokeWidth={2} />
                      <div className="step-number">
                        {index + 1}
                      </div>
                    </div>
                  </motion.div>

                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bottom-cta"
        >
          <p>Ready to streamline your attendance process?</p>
          <button className="how-primary-btn" onClick={()=>navigate("/login")}>
            Get Started Today
          </button>
        </motion.div>
      </div>
    </section>
  );
}