import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const navigate = useNavigate();

  const handleSignup = () => {
    const e = email.trim();
    const p = password.trim();
    const c = confirm.trim();

    // 1. Empty check
    if (!e || !p || !c) {
      setError("Please fill all fields");
      return;
    }

    // 2. Password length
    if (p.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    // 3. Match check
    if (p !== c) {
      setError("Passwords do not match");
      return;
    }

    // 4. Already exists
    if (localStorage.getItem(e)) {
      setError("Account already exists. Please login.");
      return;
    }

    // 5. Save user
    localStorage.setItem(e, p);

    setError("");
    setSuccess("Account created successfully!");

    setTimeout(() => {
      navigate("/login");
    }, 1500);
  };

  return (
    <div className="login-box">
      <h2 className="logo">SONICWAVE</h2>
      <p className="subtitle">Create your account</p>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <input
        type="password"
        placeholder="Confirm Password"
        value={confirm}
        onChange={(e) => setConfirm(e.target.value)}
      />

      <button onClick={handleSignup}>Create Account</button>

      {error && <div className="error">{error}</div>}
      {success && <div className="success">{success}</div>}

      <div className="links">
        <p>
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;
