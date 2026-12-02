import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

export default function RegisterPage() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const response = await axios.post(`${API_URL}/auth/register`, form);
      const token = response.data.access_token || response.data.token;
      if (token) {
        localStorage.setItem("token", token);
        navigate("/", { replace: true });
      } else {
        // Some APIs register the user but require a separate login.
        navigate("/login", { replace: true });
      }
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-page">
      <h1>Create an account</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Name</label>
        <input id="name" name="name" value={form.name} onChange={handleChange}
          autoComplete="name" required />
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" value={form.email}
          onChange={handleChange} autoComplete="email" required />
        <label htmlFor="password">Password</label>
        <input id="password" name="password" type="password" value={form.password}
          onChange={handleChange} autoComplete="new-password" minLength={8} required />
        {error && <p role="alert">{error}</p>}
        <button type="submit" disabled={loading}>
          {loading ? "Creating account..." : "Register"}
        </button>
      </form>
      <p>Already registered? <Link to="/login">Login</Link></p>
    </main>
  );
}
