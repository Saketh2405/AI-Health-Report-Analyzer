import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
    try {
      await api.post("/auth/login", {
        email,
        password,
      });

      navigate("/dashboard");
    } catch (e) {
      alert("Login Failed");
    }
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1>AI Health Report Analyzer</h1>

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br />
      <br />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <br />
      <br />

      <button onClick={login}>Login</button>

      <br />
      <br />

      <Link to="/register">Create Account</Link>
    </div>
  );
}

export default Login;
