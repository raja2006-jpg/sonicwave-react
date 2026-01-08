import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleLogin = () => {
    const e = email.trim();
    const p = password.trim();

    // 1. Empty check
    if (!e || !p) {
      setError("Please fill all fields");
      return;
    }

    // 2. Check saved password
    const savedPassword = localStorage.getItem(e);

    if (!savedPassword) {
      setError("Account does not exist. Please sign up.");
      return;
    }

    if (savedPassword !== p) {
      setError("Incorrect password");
      return;
    }

    // 3. Success
    localStorage.setItem("loggedIn", "true");
    localStorage.setItem("currentUser", e);

    navigate("/");
  };

  return (
    <div className="login-box">
      <h2 className="logo">SONICWAVE</h2>
      <p className="subtitle">Welcome back</p>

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

      <button onClick={handleLogin}>Login</button>

      {error && <div className="error">{error}</div>}

      <div className="links">
        <p>
          New here? <Link to="/signup">Create an account</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
