import React, { useState } from "react";
import api from "../api/axios";
import useAuthStore from "../stores/useAuthStore";
import { useNavigate } from "react-router-dom";
import "../styles/auth.css";

export default function Signup() {
  const setAuth = useAuthStore((s) => s.setAuth);
  const navigate = useNavigate();
  const [err, setErr] = useState("");

  const [form, setForm] = useState({
    name: "",
    username: "",
    email: "",
    password: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/auth/register", form);
      setAuth(res.data.token, res.data.user);
      navigate("/feed");
    } catch (error) {
      setErr(error.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div className="auth-container">
      <h2>Sign Up</h2>

      <form onSubmit={handleSubmit} className="auth-form">
        <input name="name" placeholder="Name" onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input name="username" placeholder="Username" onChange={(e) => setForm({ ...form, username: e.target.value })} />
        <input name="email" placeholder="Email" onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input name="password" type="password" placeholder="Password" onChange={(e) => setForm({ ...form, password: e.target.value })} />
        <button type="submit">Create Account</button>

        {err && <p className="error">{err}</p>}
      </form>
    </div>
  );
}
