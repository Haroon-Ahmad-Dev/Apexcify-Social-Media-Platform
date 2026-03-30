import React, { useState } from "react";
import api from "../api/axios";
import useAuthStore from "../stores/useAuthStore";
import { useNavigate } from "react-router-dom";
import "../styles/auth.css";

export default function Login() {
  const setAuth = useAuthStore((s) => s.setAuth);
  const [form, setForm] = useState({ emailOrUsername: "", password: "" });
  const navigate = useNavigate();
  const [err, setErr] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/auth/login", form);
      setAuth(res.data.token, res.data.user);
      navigate("/feed");
    } catch (error) {
      setErr(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="auth-container">
      <h2>Login</h2>

      <form onSubmit={handleSubmit} className="auth-form">
        <input
          name="emailOrUsername"
          placeholder="Email or Username"
          onChange={(e) =>
            setForm({ ...form, emailOrUsername: e.target.value })
          }
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <button type="submit">Login</button>

        {err && <p className="error">{err}</p>}
      </form>
    </div>
  );
}
