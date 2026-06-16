import React, { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";
import "./Auth.css";

function Register() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    full_name: "",
    email: "",
    password: "",
    role_id: 3
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const submit = async (e) => {

    e.preventDefault();

    try {

      const res = await api.post(
        "/auth/register",
        form
      );

      alert(res.data.message);

      navigate("/login");

    }
    catch (error) {

      alert(
        error.response?.data?.message ||
        "Registration Failed"
      );

    }
  };

  return (
    <div className="auth-container">

      <div className="auth-card">

        <h1 className="auth-title">
          RBAC System
        </h1>

        <h2>Create Account</h2>

        <form onSubmit={submit}>

          <input
            type="text"
            name="full_name"
            placeholder="Enter Full Name"
            value={form.full_name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            value={form.password}
            onChange={handleChange}
            required
          />

          <select
            name="role_id"
            value={form.role_id}
            onChange={handleChange}
          >
            <option value={1}>
              Admin
            </option>

            <option value={2}>
              Instructor
            </option>

            <option value={3}>
              Student
            </option>
          </select>

          <button
            type="submit"
            className="primary-btn"
          >
            Create Account
          </button>

        </form>

        <p className="switch-text">
          Already have an account?
        </p>

        <button
          className="secondary-btn"
          onClick={() => navigate("/login")}
        >
          Login
        </button>

      </div>

    </div>
  );
}

export default Register;