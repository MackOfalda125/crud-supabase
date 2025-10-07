import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../services/supabaseClient";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data, error } = await loginUser(form.email, form.password);
      if (error) throw error;
      setMessage("✅ Login Successful");
      console.log("Logged in user:", data.user);
      navigate("/heroes");
    } catch (err) {
      setMessage(err.message || "❌ Login failed");
    }
  };

  return (
    <div className="card">
      <h2 style={{ textAlign: "center", marginBottom: "1rem" }}>Login</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        />
        <button type="submit">Login</button>
      </form>

      <p style={{ textAlign: "center", marginTop: "1rem" }}>
        Don't have an account? <Link to="/register">Register</Link>
      </p>

      {message && <p style={{ textAlign: "center", marginTop: "1rem" }}>{message}</p>}
    </div>
  );
}
