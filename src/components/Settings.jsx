import { useAuth } from "../context/AuthContext";
import { usePreferences, THEMES } from "../context/PreferencesContext";
import { signOut } from "firebase/auth";
import { auth } from "../firebase/FireBaseConfig";
import { useNavigate } from "react-router-dom";
import "../styles/Settings.css";

const Settings = () => {
  const { user } = useAuth();
  const { theme, changeTheme, darkMode, toggleDarkMode } = usePreferences();
  const navigate = useNavigate();

  const themeOptions = [
    { id: THEMES.LIGHT, label: "☀️ Light", description: "Bright and clean theme" },
    { id: THEMES.DARK, label: "🌙 Dark", description: "Easy on the eyes" },
    { id: THEMES.PURPLE_NEON, label: "💜 Purple Neon", description: "Vibrant and modern" },
    { id: THEMES.OCEAN_BLUE, label: "🌊 Ocean Blue", description: "Cool and calming" },
    { id: THEMES.FOREST_GREEN, label: "🌲 Forest Green", description: "Earthy and natural" },
  ];

  const handleSignOut = async () => {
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
    <div className="settings-container">
      <h2 className="settings-title">⚙️ Settings & Profile</h2>

      {/* User Profile Section */}
      <div className="settings-card profile-card">
        <h3>👤 Profile Information</h3>
        <div className="profile-info">
          <div className="info-group">
            <label>Email Address</label>
            <div className="info-value">{user?.email}</div>
          </div>
          <div className="info-group">
            <label>Account Created</label>
            <div className="info-value">
              {user?.metadata?.creationTime 
                ? new Date(user.metadata.creationTime).toLocaleDateString()
                : "N/A"}
            </div>
          </div>
          <div className="info-group">
            <label>Last Sign In</label>
            <div className="info-value">
              {user?.metadata?.lastSignInTime 
                ? new Date(user.metadata.lastSignInTime).toLocaleDateString()
                : "N/A"}
            </div>
          </div>
        </div>
      </div>

      {/* Display Preferences - Theme Selection */}
      <div className="settings-card">
        <h3>🎨 Display Preferences</h3>
        
        <div className="theme-selection">
          <p className="theme-label">Select Your Theme:</p>
          <div className="theme-grid">
            {themeOptions.map(option => (
              <button
                key={option.id}
                className={`theme-option ${theme === option.id ? 'active' : ''}`}
                onClick={() => changeTheme(option.id)}
                title={option.description}
              >
                <span className="theme-icon">{option.label.split(' ')[0]}</span>
                <span className="theme-name">{option.label.split(' ').slice(1).join(' ')}</span>
                <span className="theme-desc">{option.description}</span>
                {theme === option.id && <span className="theme-checkmark">✓</span>}
              </button>
            ))}
          </div>
        </div>

        {/* Legacy Dark Mode Toggle for compatibility */}
        <div className="preference-item" style={{ marginTop: '1.5rem', borderTop: '1px solid rgba(156, 39, 176, 0.2)', paddingTop: '1rem' }}>
          <div className="preference-label">
            <label htmlFor="darkMode">Quick Dark Mode Toggle</label>
            <span className="preference-description">Quick switch between dark and light</span>
          </div>
          <label className="toggle-switch">
            <input 
              id="darkMode"
              type="checkbox" 
              checked={darkMode}
              onChange={toggleDarkMode}
            />
            <span className="toggle-slider"></span>
          </label>
        </div>
      </div>

      {/* About Section */}
      <div className="settings-card about-card">
        <h3>ℹ️ About TimeTravel</h3>
        <div className="about-content">
          <p><strong>Version:</strong> 2.0 (Advanced)</p>
          <p><strong>Features:</strong> Historical Events, Timeline Explorer, Travel History, Favorites, Multiple Themes</p>
          <p><strong>Technology:</strong> React 19 + Firebase + Vite</p>
          <p className="about-description">
            TimeTravel is an advanced interactive UI application that allows you to explore historical events through the ages. Jump through time, discover events, and keep track of your favorite moments in history.
          </p>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="settings-card danger-card">
        <h3>🔴 Danger Zone</h3>
        <button className="danger-btn" onClick={handleSignOut}>
          🚪 Sign Out
        </button>
      </div>
    </div>
  );
};

export default Settings;
