import { useAuth } from "../context/AuthContext";
import { usePreferences } from "../context/PreferencesContext";
import { useState } from "react";
import TimeDisplay from "./TimeDisplay";
import Calendar from "./Calendar";
import "../styles/Dashboard.css";

const Dashboard = () => {
  const { user } = useAuth();
  const { 
    travelHistory, 
    favoriteYears,
    clearTravelHistory,
    toggleFavoriteYear,
  } = usePreferences();
  const [activeTab, setActiveTab] = useState("history");

  const getStatistics = () => {
    if (travelHistory.length === 0) return null;

    const years = travelHistory.map(h => h.year);
    const minYear = Math.min(...years);
    const maxYear = Math.max(...years);
    const avgYear = Math.round(years.reduce((a, b) => a + b) / years.length);

    return {
      totalJumps: travelHistory.length,
      minYear,
      maxYear,
      avgYear,
      favoriteCount: favoriteYears.length,
    };
  };

  const stats = getStatistics();

  const formatDate = (isoString) => {
    const date = new Date(isoString);
    return date.toLocaleDateString() + " " + date.toLocaleTimeString();
  };

  return (
    <div className="dashboard-container">
      <h2 className="dashboard-title">📊 Your TimeTravel Dashboard</h2>

      <div className="user-welcome">
        <h3>Welcome, {user?.email?.split("@")[0]}!</h3>
        <p>Explore your time travel journey</p>
      </div>

      {/* Time Display */}
      <TimeDisplay />

      {/* Calendar with Date Search */}
      <Calendar />

      {stats && (
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">🚀</div>
            <div className="stat-content">
              <div className="stat-value">{stats.totalJumps}</div>
              <div className="stat-label">Total Jumps</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">⭐</div>
            <div className="stat-content">
              <div className="stat-value">{stats.favoriteCount}</div>
              <div className="stat-label">Favorites</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">📅</div>
            <div className="stat-content">
              <div className="stat-value">{stats.minYear}</div>
              <div className="stat-label">Earliest Year</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">🔮</div>
            <div className="stat-content">
              <div className="stat-value">{stats.maxYear}</div>
              <div className="stat-label">Latest Year</div>
            </div>
          </div>
        </div>
      )}

      <div className="tabs">
        <button 
          className={`tab-btn ${activeTab === "history" ? "active" : ""}`}
          onClick={() => setActiveTab("history")}
        >
          📜 Travel History
        </button>
        <button 
          className={`tab-btn ${activeTab === "favorites" ? "active" : ""}`}
          onClick={() => setActiveTab("favorites")}
        >
          ⭐ Favorite Years
        </button>
      </div>

      {activeTab === "history" && (
        <div className="tab-content">
          <div className="content-header">
            <h3>Your Time Travel History</h3>
            {travelHistory.length > 0 && (
              <button className="clear-btn" onClick={clearTravelHistory}>
                🗑️ Clear History
              </button>
            )}
          </div>

          {travelHistory.length === 0 ? (
            <div className="empty-state">
              <p>You haven't started your time travel journey yet!</p>
              <p>Go to the Timeline and jump through years to begin.</p>
            </div>
          ) : (
            <div className="history-list">
              {travelHistory.map((entry, idx) => (
                <div key={entry.id} className="history-item">
                  <div className="history-number">{idx + 1}</div>
                  <div className="history-content">
                    <div className="history-year">Year {entry.year}</div>
                    <div className="history-time">{formatDate(entry.timestamp)}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === "favorites" && (
        <div className="tab-content">
          <div className="content-header">
            <h3>Your Favorite Years</h3>
          </div>

          {favoriteYears.length === 0 ? (
            <div className="empty-state">
              <p>No favorite years yet!</p>
              <p>Click the ★ button on any year to add it to favorites.</p>
            </div>
          ) : (
            <div className="favorites-grid">
              {favoriteYears.sort((a, b) => a - b).map((year, idx) => (
                <div key={idx} className="favorite-card">
                  <div className="fav-year">{year}</div>
                  <button 
                    className="remove-fav-btn"
                    onClick={() => toggleFavoriteYear(year)}
                    title="Remove from favorites"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
