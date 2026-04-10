import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useNavigate, Link } from "react-router-dom";
import { auth } from "../firebase/FireBaseConfig";

const SignIn = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSignin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (!email || !password) {
      setError("Please enter email and password");
      setLoading(false);
      return;
    }

    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/home");
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async () => {
    setError("");
    setLoading(true);
    setEmail("demo@example.com");
    setPassword("demo123456");
    
    try {
      await signInWithEmailAndPassword(auth, "demo@example.com", "demo123456");
      navigate("/home");
    } catch (error) {
      setError("Demo account not available. Please create an account.");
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

      <div className="auth-overlay"></div>

      <form className="auth-form" onSubmit={handleSignin}>
        <h2>⏰ Welcome Back</h2>
        <p>Continue your time travel journey</p>

        {error && <div className="error-message">{error}</div>}

        <div className="form-group">
          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            type="email"
            placeholder="your@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button
          type="submit"
          className="auth-button"
          disabled={loading}
        >
          {loading ? "Signing In..." : "Sign In"}
        </button>

        <div className="auth-link">
          Don't have an account? <Link to="/">Sign Up</Link>
          <br />
          <span style={{ fontSize: "0.75rem", marginTop: "0.8rem", display: "inline-block" }}>
            Prefer simple signup? <Link to="/quick-signup">Quick Signup</Link>
          </span>
        </div>
      </form>
    </div>
  );
};

export default SignIn;
