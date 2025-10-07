import { useState } from "react";
import { Link } from "react-router-dom";
import { registerUser } from "../services/supabaseClient";

export default function Register() {
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data, error } = await registerUser(form.email, form.password);
      if (error) throw error;
      setMessage("✅ Register Successful");
      console.log("Registered user:", data.user);
    } catch (err) {
      setMessage(err.message || "❌ Registration failed");
    }
  };

  return (
    <div className="card">
      <h2 style={{ textAlign: "center", marginBottom: "1rem" }}>Register</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="username"
          placeholder="Username"
          value={form.username}
          onChange={handleChange}
          required
        />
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
        <button type="submit">Register</button>
      </form>

      <p style={{ textAlign: "center", marginTop: "1rem" }}>
        Already have an account? <Link to="/">Login</Link>
      </p>

      {message && <p style={{ textAlign: "center", marginTop: "1rem" }}>{message}</p>}
    </div>
  );
}
