
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const API_URL = "http://127.0.0.1:8000/api";

function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await axios.post(`${API_URL}/admin/login`, {
        email,
        password,
      });

      if (response.data.success) {
        sessionStorage.setItem("admin_token", response.data.token);
        navigate("/admin/dashboard");
      }
    } catch (err) {
      setError(
        err.response?.data?.message || "Login failed. Check your credentials."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "#080f1e",
      color: "white",
      padding: "20px"
    }}>
      <form onSubmit={handleLogin} style={{
        width: "100%",
        maxWidth: "400px",
        padding: "35px",
        background: "#111c30",
        borderRadius: "16px",
        border: "1px solid #263650"
      }}>
        <h1 style={{ marginBottom: "10px" }}>Admin Login</h1>
        <p style={{ color: "#94a3b8", marginBottom: "25px" }}>
          Sign in to manage your portfolio.
        </p>

        <label>Email Address</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          placeholder="Enter admin email"
          style={inputStyle}
        />

        <label>Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          placeholder="Enter password"
          style={inputStyle}
        />

        {error && (
          <p style={{ color: "#fb7185", marginBottom: "15px" }}>
            {error}
          </p>
        )}

        <button type="submit" disabled={loading} style={buttonStyle}>
          {loading ? "Signing in..." : "Login"}
        </button>

        <button
          type="button"
          onClick={() => navigate("/")}
          style={{
            ...buttonStyle,
            background: "transparent",
            border: "1px solid #334155",
            marginTop: "12px"
          }}
        >
          Back to Portfolio
        </button>
      </form>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "13px",
  margin: "10px 0 20px",
  borderRadius: "8px",
  border: "1px solid #334155",
  background: "#0b1424",
  color: "white",
  boxSizing: "border-box"
};

const buttonStyle = {
  width: "100%",
  padding: "13px",
  borderRadius: "8px",
  border: "none",
  background: "#14b8a6",
  color: "#06121d",
  fontWeight: "bold",
  cursor: "pointer"
};

export default AdminLogin;
