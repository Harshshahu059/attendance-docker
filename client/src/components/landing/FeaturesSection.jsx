import { motion } from "motion/react";
import { LuQrCode } from "react-icons/lu";
import { IoBarChart } from "react-icons/io5";
import { IoShieldOutline } from "react-icons/io5";
import { LuUsersRound } from "react-icons/lu";
import { useEffect, useRef, useState } from "react";
import "./style/FeaturesSection.css";

const features = [
  {
    icon: LuQrCode,
    title: "Dynamic QR Generation",
    description:
      "Generate unique, time-sensitive QR codes for each session. Automatically refreshes to prevent proxy attendance.",
  },
  {
    icon: IoBarChart,
    title: "Real-Time Tracking",
    description:
      "Monitor attendance live as it happens. Get instant insights with comprehensive analytics and reporting.",
  },
  {
    icon: LuUsersRound,
    title: "Role-Based Access",
    description:
      "Separate portals for Admin, Faculty, and Students with customized dashboards and permissions.",
  },
  {
    icon: IoShieldOutline,
    title: "Secure & Proxy-Proof",
    description:
      "Location-based verification, time restrictions, and encrypted data ensure authentic attendance records.",
  },
];

function FeatureCard({ feature, index }) {
  const [isInView, setIsInView] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsInView(true);
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const Icon = feature.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="feature-card-wrapper"
    >
      <div className="feature-card">
        <motion.div
          whileHover={{ rotate: 360 }}
          transition={{ duration: 0.6 }}
          className="icon-box"
        >
          <Icon size={30} color="white" strokeWidth={2} />
        </motion.div>

        <h3>{feature.title}</h3>
        <p>{feature.description}</p>
      </div>
    </motion.div>
  );
}

export function FeaturesSection() {
  return (
    <section id="features" className="features-section">
      <div className="features-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="features-header"
        >
          <span className="feature-badge">⚡ Powerful Features</span>
          <h2>Everything You Need</h2>
          <p>
            Built for modern educational institutions with security and simplicity in mind.
          </p>
        </motion.div>

        <div className="features-grid">
          {features.map((feature, index) => (
            <FeatureCard key={index} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}