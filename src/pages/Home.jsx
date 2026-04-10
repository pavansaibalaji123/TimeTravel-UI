import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { usePreferences } from "../context/PreferencesContext";
import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase/FireBaseConfig";
import Timeline from "../components/Timeline";
import Dashboard from "../components/Dashboard";
import Settings from "../components/Settings";
import "../styles/Home.css";

const Home = () => {
  const { user } = useAuth();
  const { darkMode } = usePreferences();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState("timeline");

  const handleLogout = async () => {
    if (window.confirm("Are you sure you want to sign out?")) {
      try {
        await signOut(auth);
        navigate("/signin");
      } catch (error) {
        alert("Error signing out: " + error.message);
      }
    }
  };

  return (
    <div className={`home-container ${darkMode ? 'dark-mode' : ''}`}>
      <video className="video-bg" autoPlay muted loop playsInline>
        <source src="/background.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <div className="overlay" />

      <div className="home-wrapper">
        {/* Sidebar Navigation */}
        <nav className="sidebar-nav">
          <div className="logo-section">
            <div className="logo">⏰</div>
            <h1>TimeTravel</h1>
          </div>

          <div className="nav-items">
            <button
              className={`nav-item ${activeSection === "timeline" ? "active" : ""}`}
              onClick={() => setActiveSection("timeline")}
            >
              <span className="nav-icon">🗺️</span>
              <span className="nav-label">Timeline</span>
            </button>

            <button
              className={`nav-item ${activeSection === "dashboard" ? "active" : ""}`}
              onClick={() => setActiveSection("dashboard")}
            >
              <span className="nav-icon">📊</span>
              <span className="nav-label">Dashboard</span>
            </button>

            <button
              className={`nav-item ${activeSection === "settings" ? "active" : ""}`}
              onClick={() => setActiveSection("settings")}
            >
              <span className="nav-icon">⚙️</span>
              <span className="nav-label">Settings</span>
            </button>

            <button
              className={`nav-item ${activeSection === "profile" ? "active" : ""}`}
              onClick={() => navigate("/profile")}
            >
              <span className="nav-icon">👤</span>
              <span className="nav-label">Profile</span>
            </button>
          </div>

          <div className="user-section">
            <div className="user-info">
              <div className="user-avatar">👤</div>
              <div className="user-email">{user?.email?.split("@")[0]}</div>
            </div>
            <button 
              className="nav-item logout-btn"
              onClick={handleLogout}
              title="Sign out from your account"
            >
              <span className="nav-icon">🚪</span>
              <span className="nav-label">Logout</span>
            </button>
          </div>
        </nav>

        {/* Main Content */}
        <main className="main-content">
          <div className="content-header">
            <h2>
              {activeSection === "timeline" && "🗺️ Timeline Explorer"}
              {activeSection === "dashboard" && "📊 Dashboard"}
              {activeSection === "settings" && "⚙️ Settings"}
            </h2>
          </div>

          <div className="content-area">
            {activeSection === "timeline" && <Timeline />}
            {activeSection === "dashboard" && <Dashboard />}
            {activeSection === "settings" && <Settings />}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Home;
