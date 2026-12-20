import React, { useState  ,useLayoutEffect} from "react";
import {
  IoMenu,
  IoClose,
  IoNotificationsOutline,
  IoLogOutOutline,
  IoSettingsOutline,
  IoQrCodeOutline,
} from "react-icons/io5";
import "../../layout/adminLayout/AdminLayout.css";
import { MdManageHistory } from "react-icons/md";
import { MdOutlineDashboard } from "react-icons/md";

import { useNavigate ,useLocation } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logoutFaculty, resetFacultyAuthState } from "../../store/faculty/facultyAuthSlice";


function FacultyLayout({ children, user }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeView, setActiveView] = useState("/admin/dashboard");
  const navigate = useNavigate()
  const dispatch = useDispatch();
  const location = useLocation();

  const navLinks = [
    { icon: <MdOutlineDashboard size={20} />, label: "Dashboard", path: "/faculty/dashboard" },
    { icon: <IoQrCodeOutline size={19} />, label: "Generate QR", path: "/faculty/generate-qr" },
    { icon: <MdManageHistory size={20} />, label: "Attendance", path: "/faculty/attendance" },
  ];

  const handleLogout = () => {
    dispatch(logoutFaculty());
    dispatch(resetFacultyAuthState());
    navigate("/");
  }

  useLayoutEffect(() => {
   setActiveView(location.pathname);
  }, []);

    


  return (
    <div className="layout">

      {/* Top Navbar */}
      <header className="navbar">
        <div className="navbar-left">
          <button
            className="menu-btn"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            {sidebarOpen ? <IoClose size={22} /> : <IoMenu size={22} />}
          </button>

          <div className="brand">
           <div className="landing-logo-icon">
              <span>P</span>
            </div>
            <span className="brand-name">Presentra</span>
          </div>
        </div>

        <div className="navbar-right">
          {/* <div className="user-info">
            <div className="user-text">
              <p className="user-name">Harsh</p>
              <span className="user-role">Admin</span>
            </div>
            <div className="avatar">
              <img
                src="http://res.cloudinary.com/dakw5gt2m/image/upload/v1768894039/fzlmmrrkm0zq6dkmrgsr.jpg"
                alt="Profile"
              />
            </div>
          </div> */}

          <button className="logout-btn" onClick={handleLogout}>
            <IoLogOutOutline size={20} />
          </button>
        </div>
      </header>


      <div className="body">

        {/* Sidebar */}
        <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
          <nav>
            {navLinks.map((link) => (
              <button
                key={link.path}
                className={`nav-item ${activeView === link.path ? "active" : ""
                  }`}
                onClick={() => { navigate(link.path); setActiveView(link.path); setSidebarOpen(false) }}
              > 
                {link.icon}
                {link.label}
              </button>
            ))}
          </nav>

          <div className="faculty-sidebar-footer">
             <div className="sidebar-footer-item">
                        <button className="nav-item" id="setting" onClick={handleLogout}>
                         <IoLogOutOutline size={20} color="red" />
                         Logout
                       </button>
              </div>
          </div>
        </aside>

        {/* Overlay */}
        {sidebarOpen && (
          <div
            className="overlay"
            onClick={() => setSidebarOpen(false)}
          ></div>
        )}

        {/* Main Content */}
            
        <main className="content"  onClick={() => setSidebarOpen(false)}>
          {children}
        </main>
      </div>
    </div>
  );
}

export default FacultyLayout;