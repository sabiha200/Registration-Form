import React, { useState } from 'react';
import { logReg } from '../services/api';
import { Link, useNavigate } from 'react-router';

const Registration = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const validate = () => {
    if (!formData.name.trim()) return "Name is required";
    if (!formData.email.includes("@")) return "Enter a valid email";
    if (formData.password.length < 6) return "Password must be at least 6 chars";
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); setSuccess("");
    const validationError = validate();
    if (validationError) { setError(validationError); return; }

    try {
      setLoading(true);
      const res = await logReg.reg(formData);
      setSuccess("Registration successful. Please login.");
      setFormData({ name: "", email: "", password: "" });
      navigate("/login");
    } catch (err) {
      const message = err?.response?.data?.message || err.message || "Registration failed";
      setError(message);
    } finally {setLoading(false); }
  };

  return (
    <div className="pt-60 flex justify-center items-center">
      <div className="w-96 p-6 bg-white rounded-xl shadow-md flex flex-col gap-4">
        <h3 className="text-3xl font-semibold text-center mb-4">Sign Up</h3>

        {error && <div className="text-red-500">{error}</div>}
        {success && <div className="text-green-500">{success}</div>}

        <input
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          className="border p-2 rounded"
        />
        <input
          name="email"
          placeholder="Email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          className="border p-2 rounded"
        />
        <input
          name="password"
          placeholder="Password"
          type="password"
          value={formData.password}
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <button
          onClick={handleSubmit}
          disabled={loading}
          className="bg-cyan-500 text-white py-2 rounded"
        >
          {loading ? "Registering..." : "Sign Up"}
        </button>

        <p className="text-center text-sm text-gray-600">
          Already have an account?
          <Link to="/" className="ml-1 text-cyan-500 font-bold">Sign in</Link>
        </p>
      </div>
    </div>
  );
};

export default Registration;
