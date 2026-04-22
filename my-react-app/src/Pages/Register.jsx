import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Auth.css";
import { api } from "../Services/api";

function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [message, setMessage] = useState("");

  const onChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();

    if (!form.name || !form.email || !form.password || !form.confirmPassword) {
      setMessage("Please fill all fields.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setMessage("password do not match.");
      return;
    }

    try {
      await api.register({
        name: form.name,
        email: form.email,
        password: form.password,
      });

      setMessage("Registration successful. Redirecting to login...");
      setTimeout(() => navigate("/login"), 700);
    } catch (error) {
      setMessage(error.message || "Registration failed.");
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-card">
        <h1>Create Account</h1>
        <p className="auth-subtitle">Register to start shopping at E-Shop.</p>

        <form onSubmit={onSubmit} className="auth-form">
          <label htmlFor="name">Full Name</label>
          <input
            id="name"
            name="name"
            value={form.name}
            onChange={onChange}
            type="text"
            placeholder="Enter your name"
          />

          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            value={form.email}
            onChange={onChange}
            type="email"
            placeholder="you@example.com"
          />

          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            value={form.password}
            onChange={onChange}
            type="password"
            placeholder="Create password"
          />

          <label htmlFor="confirmPassword">Confirm Password</label>
          <input
            id="confirmPassword"
            name="confirmPassword"
            value={form.confirmPassword}
            onChange={onChange}
            type="password"
            placeholder="Confirm password"
          />

          <button type="submit">Register</button>
        </form>

        {message && <p className="auth-message">{message}</p>}

        <p className="auth-switch">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </section>
    </main>
  );
}

export default Register;
