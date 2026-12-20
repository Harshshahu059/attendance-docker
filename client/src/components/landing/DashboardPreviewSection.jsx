import { motion } from "motion/react";
import { IoIosTrendingUp } from "react-icons/io";
import { LuUsersRound } from "react-icons/lu";
import { CiCalendar } from "react-icons/ci";
import { FaAward } from "react-icons/fa6";
import { useRef, useState } from "react";
import "./style/DashboardPreviewSection.css";

export function DashboardPreviewSection() {
  const [tiltX, setTiltX] = useState(0);
  const [tiltY, setTiltY] = useState(0);
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;

    setTiltX(rotateX);
    setTiltY(rotateY);
  };

  const handleMouseLeave = () => {
    setTiltX(0);
    setTiltY(0);
  };

  const stats = [
    { icon: LuUsersRound, label: "Total Students", value: "1,247", color: "blue" },
    { icon: IoIosTrendingUp, label: "Present Today", value: "1,189", color: "green" },
    { icon: CiCalendar, label: "Total Classes", value: "42", color: "purple" },
    { icon: FaAward, label: "Attendance Rate", value: "95.3%", color: "orange" },
  ];

  return (
    <section id="dashboard" className="landing-dashboard-section">
      <div className="landing-dashboard-container">
        <div className="landing-dashboard-header">
          <div className="dasboard-badge">📊 Dashboard</div>
          <h2>Complete Control. Real-Time Insights.</h2>
          <p>
            Monitor attendance, track patterns, and generate reports with our intuitive dashboard
          </p>
        </div>

        <div className="landing-dashboard-wrapper">
          <motion.div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ rotateX: tiltX, rotateY: tiltY }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="landing-dashboard-card"
          >
            <div className="landing-dashboard-top">
              <h3>Attendance Dashboard</h3>
              <span className="landing-date-badge">📅 Feb 25, 2026</span>
            </div>

            <div className="landing-stats-grid">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={index}
                    whileHover={{ y: -5 }}
                    className={`landing-stat-card ${stat.color}`}
                  >
                    <div className="landing-stat-icon">
                      <Icon size={22} color="white" />
                    </div>
                    <div className="landing-stat-label">{stat.label}</div>
                    <div className="landing-stat-value">{stat.value}</div>
                  </motion.div>
                );
              })}
            </div>

            <div className="landing-chart-section">
              <h4>Weekly Attendance Trend</h4>

              <div className="landing-charts-row">

                {/* Bar Chart */}
                <div className="landing-bar-chart">
                  <div className="landing-chart-bars">
                    {[75, 88, 92, 78, 95, 90, 85].map((height, index) => (
                      <div key={index} className="landing-bar-wrapper">
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ height: `${height}%` }}
                          transition={{ duration: 0.8 }}
                          className="landing-bar"
                        />
                        <span>
                          {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][index]}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Pie Chart */}
                <div className="landing-pie-chart">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.6 }}
                    className="landing-pie"
                  />
                  <div className="landing-pie-labels">
                    <div><span className="landing-dot present" /> Present (88%)</div>
                    <div><span className="landing-dot absent" /> Absent (12%)</div>
                  </div>
                </div>

              </div>
            </div>
          </motion.div>
        </div>

        <div className="landing-dashboard-features">
          <div>
            <strong>Live Updates</strong>
            <span>Real-time sync</span>
          </div>
          <div>
            <strong>Export Reports</strong>
            <span>PDF & Excel</span>
          </div>
          <div>
            <strong>Web Access</strong>
            <span>Access from any device</span>
          </div>
        </div>
      </div>
    </section>
  );
}