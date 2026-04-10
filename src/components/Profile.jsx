import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { usePreferences } from "../context/PreferencesContext";
import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase/FireBaseConfig";
import "../styles/Profile.css";

const Profile = () => {
  const { user } = useAuth();
  const { travelHistory, favoriteYears } = usePreferences();
  const navigate = useNavigate();
  const [isEditingName, setIsEditingName] = useState(false);
  const [displayName, setDisplayName] = useState(user?.displayName || user?.email?.split("@")[0] || "Time Traveler");
  const [editedName, setEditedName] = useState(displayName);
  const [showSignOutConfirm, setShowSignOutConfirm] = useState(false);

  // Calculate user stats
  const totalTravels = travelHistory ? travelHistory.length : 0;
  const totalFavorites = favoriteYears ? favoriteYears.length : 0;
  const accountCreatedDate = user?.metadata?.creationTime
    ? new Date(user.metadata.creationTime).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "Account created";

  const handleSaveName = () => {
    if (editedName.trim()) {
      setDisplayName(editedName);
      setIsEditingName(false);
      // Note: To update Firebase displayName, use updateProfile:
      // import { updateProfile } from "firebase/auth";
      // await updateProfile(auth.currentUser, { displayName: editedName });
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      navigate("/signin");
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  return (
    <div className="profile-container">
      {/* Profile Header Background */}
      <div className="profile-bg-layer"></div>
      <div className="profile-morphing-blob"></div>

      {/* Main Profile Card */}
      <div className="profile-main-card">
        {/* Avatar Section */}
        <div className="profile-avatar-section">
          <div className="profile-avatar">
            <span className="avatar-emoji">👤</span>
          </div>
          <h2 className="profile-name">
            {isEditingName ? (
              <div className="name-edit-mode">
                <input
                  type="text"
                  value={editedName}
                  onChange={(e) => setEditedName(e.target.value)}
                  placeholder="Enter your name"
                  className="name-input"
                  autoFocus
                />
                <button onClick={handleSaveName} className="save-btn">
                  Save
                </button>
                <button
                  onClick={() => {
                    setIsEditingName(false);
                    setEditedName(displayName);
                  }}
                  className="cancel-btn"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <div className="name-view-mode">
                <span>{displayName}</span>
                <button
                  onClick={() => setIsEditingName(true)}
                  className="edit-name-btn"
                  title="Edit name"
                >
                  ✏️
                </button>
              </div>
            )}
          </h2>
          <p className="profile-email">{user?.email}</p>
        </div>

        {/* Account Info Section */}
        <div className="profile-info-grid">
          <div className="info-card account-info">
            <h3 className="info-title">Account Information</h3>
            <div className="info-item">
              <label>Email Address</label>
              <p className="info-value">{user?.email}</p>
            </div>
            <div className="info-item">
              <label>Account Created</label>
              <p className="info-value">{accountCreatedDate}</p>
            </div>
            <div className="info-item">
              <label>User ID</label>
              <p className="info-value user-id">{user?.uid?.substring(0, 16)}...</p>
            </div>
            <div className="info-item">
              <label>Verification Status</label>
              <p className="info-value">
                <span className={`status-badge ${user?.emailVerified ? "verified" : "unverified"}`}>
                  {user?.emailVerified ? "✓ Verified" : "⚠️ Unverified"}
                </span>
              </p>
            </div>
          </div>

          {/* Statistics Section */}
          <div className="info-card stats-info">
            <h3 className="info-title">Travel Statistics</h3>
            <div className="stats-grid">
              <div className="stat-item">
                <div className="stat-number">{totalTravels}</div>
                <div className="stat-label">Time Jumps</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">{totalFavorites}</div>
                <div className="stat-label">Favorites</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">{totalTravels > 0 ? Math.floor(totalTravels / 2) : 0}</div>
                <div className="stat-label">Eras Explored</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">100%</div>
                <div className="stat-label">Time Mastery</div>
              </div>
            </div>
          </div>
        </div>

        {/* Activity Section */}
        <div className="profile-activity-section">
          <h3 className="section-title">Recent Activities</h3>
          {travelHistory && travelHistory.length > 0 ? (
            <div className="activity-list">
              {[...travelHistory]
                .reverse()
                .slice(0, 5)
                .map((travel, index) => (
                  <div key={index} className="activity-item">
                    <span className="activity-emoji">🌍</span>
                    <span className="activity-text">Jumped to year <strong>{travel.year}</strong></span>
                    <span className="activity-time">
                      {travel.timestamp ? new Date(travel.timestamp).toLocaleDateString() : "Recently"}
                    </span>
                  </div>
                ))}
            </div>
          ) : (
            <p className="no-activities">No time travels yet. Start exploring!</p>
          )}
        </div>

        {/* Action Buttons Section */}
        <div className="profile-actions">
          <button className="action-btn primary-btn" onClick={() => navigate("/home")}>
            ← Back to Home
          </button>
          <button
            className="action-btn danger-btn"
            onClick={() => setShowSignOutConfirm(true)}
          >
            Log Out
          </button>
        </div>
      </div>

      {/* Sign Out Confirmation Modal */}
      {showSignOutConfirm && (
        <div className="confirmation-modal">
          <div className="modal-content">
            <h3>Confirm Sign Out</h3>
            <p>Are you sure you want to sign out from TimeTravel?</p>
            <div className="modal-actions">
              <button
                className="modal-btn cancel-modal-btn"
                onClick={() => setShowSignOutConfirm(false)}
              >
                Cancel
              </button>
              <button className="modal-btn confirm-modal-btn" onClick={handleSignOut}>
                Yes, Sign Out
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
