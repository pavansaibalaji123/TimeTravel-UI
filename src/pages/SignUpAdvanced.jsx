import { useState } from "react";
import { createUserWithEmailAndPassword, signOut } from "firebase/auth";
import { useNavigate, Link } from "react-router-dom";
import { auth } from "../firebase/FireBaseConfig";

const SignUpAdvanced = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [historicalPeriod, setHistoricalPeriod] = useState("ancient");
  const [interests, setInterests] = useState([]);
  const [newsletter, setNewsletter] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [showTermsModal, setShowTermsModal] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();

  const interestOptions = [
    { id: "art", label: "Art & Culture" },
    { id: "science", label: "Science & Innovation" },
    { id: "politics", label: "Politics & War" },
    { id: "daily-life", label: "Daily Life" },
    { id: "technology", label: "Technology" },
    { id: "exploration", label: "Exploration" },
  ];

  const handleInterestToggle = (interestId) => {
    setInterests((prev) =>
      prev.includes(interestId)
        ? prev.filter((id) => id !== interestId)
        : [...prev, interestId]
    );
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Validation
    if (!firstName || !lastName || !email || !password || !confirmPassword) {
      setError("Please fill in all required fields");
      setLoading(false);
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      setLoading(false);
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      setLoading(false);
      return;
    }

    if (!termsAccepted) {
      setError("You must accept the Terms & Conditions");
      setLoading(false);
      return;
    }

    if (dateOfBirth && new Date(dateOfBirth) > new Date()) {
      setError("Date of birth cannot be in the future");
      setLoading(false);
      return;
    }

    try {
      // Create Firebase account
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      
      // Could save additional profile data here (name, preferences, etc.)
      // For now, just sign out and redirect
      await signOut(auth);
      navigate("/signin");
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <video autoPlay muted loop playsInline className="auth-video">
        <source src="/background1.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <div className="overlay"></div>

      <form className="auth-form advanced-form" onSubmit={handleSignup}>
        <h2>⏰ Create Your Journey</h2>
        <p>Advanced account setup for TimeTravel explorers</p>

        {error && <div className="error-message">{error}</div>}

        {/* Name Fields */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
          <div className="form-group">
            <label htmlFor="firstName">First Name *</label>
            <input
              id="firstName"
              type="text"
              placeholder="Your first name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="lastName">Last Name *</label>
            <input
              id="lastName"
              type="text"
              placeholder="Your last name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
          </div>
        </div>

        {/* Email Field */}
        <div className="form-group">
          <label htmlFor="email">Email Address *</label>
          <input
            id="email"
            type="email"
            placeholder="your@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        {/* Password Fields */}
        <div className="form-group">
          <label htmlFor="password">Password *</label>
          <div className="password-input-wrapper">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter password (min 6 characters)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              type="button"
              className="password-toggle-btn"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "👁️" : "👁️‍🗨️"}
            </button>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="confirmPassword">Confirm Password *</label>
          <div className="password-input-wrapper">
            <input
              id="confirmPassword"
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Confirm password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
            <button
              type="button"
              className="password-toggle-btn"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            >
              {showConfirmPassword ? "👁️" : "👁️‍🗨️"}
            </button>
          </div>
        </div>

        {/* Date of Birth */}
        

        {/* Historical Period Interest */}
        

       

        

        {/* Terms & Conditions */}
        <div className="checkbox-group">
          <label className="checkbox-label">
            <input
              type="checkbox"
              className="checkbox-input"
              checked={termsAccepted}
              onChange={(e) => setTermsAccepted(e.target.checked)}
              required
            />
            <span>
              I agree to the{" "}
              <button
                type="button"
                className="terms-link"
                onClick={(e) => {
                  e.preventDefault();
                  setShowTermsModal(true);
                }}
              >
                Terms & Conditions
              </button>
              {" "}*
            </span>
          </label>
        </div>

        <button
          type="submit"
          className="auth-button advanced-button"
          disabled={loading}
        >
          {loading ? "Creating Your Account..." : "Start Your Journey"}
        </button>

        <div className="auth-link">
          Already have an account? <Link to="/signin">Sign In</Link>
          <br />
          <span style={{ fontSize: "0.75rem", marginTop: "0.8rem", display: "inline-block" }}>
            Prefer simple signup? <Link to="/quick-signup">Quick Signup</Link>
          </span>
        </div>
      </form>

      {/* Terms Modal */}
      {showTermsModal && (
        <div className="modal-overlay" onClick={() => setShowTermsModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Terms & Conditions</h3>
              <button
                className="modal-close"
                onClick={() => setShowTermsModal(false)}
              >
                ✕
              </button>
            </div>
            <div className="modal-body">
              <h4>🕐 TimeTravel Service Agreement</h4>
              <p>
                Welcome to TimeTravel! By creating an account and using our service, you agree to the following terms:
              </p>

              <h4>1. Account Responsibility</h4>
              <p>
                You are responsible for maintaining the confidentiality of your account credentials. You agree to notify us immediately of any unauthorized use of your account.
              </p>

              <h4>2. User Content</h4>
              <p>
                You retain all rights to any content you create within TimeTravel. By uploading or sharing content, you grant us permission to store, display, and distribute it as needed for the service.
              </p>

              <h4>3. Acceptable Use</h4>
              <p>
                Users agree not to use TimeTravel for:
              </p>
              <ul style={{ marginLeft: "1rem", opacity: 0.8 }}>
                <li>Illegal activities or content</li>
                <li>Harassment or abuse of other users</li>
                <li>Unauthorized access to systems</li>
                <li>Spreading misinformation</li>
              </ul>

              <h4>4. Limitation of Liability</h4>
              <p>
                TimeTravel is provided "as is" without warranties. We are not liable for any indirect or consequential damages arising from your use of the service.
              </p>

              <h4>5. Changes to Terms</h4>
              <p>
                We reserve the right to modify these terms at any time. Continued use of the service indicates your acceptance of changes.
              </p>

              <h4>6. Contact</h4>
              <p>
                For questions or concerns, please contact our support team at support@timetravel.local
              </p>
            </div>
            <div className="modal-footer">
              <button
                className="modal-button"
                onClick={() => setShowTermsModal(false)}
              >
                I Understand
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SignUpAdvanced;
