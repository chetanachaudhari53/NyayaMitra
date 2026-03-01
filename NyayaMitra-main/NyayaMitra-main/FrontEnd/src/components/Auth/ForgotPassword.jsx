import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import api from "../../utils/api";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!email || !/\S+@\S+\.\S+/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setLoading(true);
    try {
      const res = await api.post("/users/auth/forgot-password", { email });
      setSuccess(
        res.data?.message ||
          "If that email exists, a reset link has been sent."
      );
    } catch (err) {
      console.error("Forgot password error:", err);
      setError(
        err.response?.data?.message ||
          "Could not process your request. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen gradient-indian flex items-center justify-center p-4 text-white">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-lg bg-gray-900/70 border border-accent-light rounded-2xl p-8 backdrop-blur"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-gradient-saffron rounded-lg flex items-center justify-center font-bold">
            ⚖
          </div>
          <h1 className="text-2xl font-bold text-gradient-saffron">
            NyayaMitra
          </h1>
        </div>

        <h2 className="text-3xl font-bold mb-2">Forgot password</h2>
        <p className="text-gray-400 mb-6">
          Enter the email associated with your account. If it exists, we&apos;ll
          send a secure link to reset your password.
        </p>

        {error && (
          <div className="mb-4 p-3 bg-red-500/15 border border-red-500/30 rounded-lg text-sm text-red-200">
            {error}
          </div>
        )}
        {success && (
          <div className="mb-4 p-3 bg-green-500/15 border border-green-500/30 rounded-lg text-sm text-green-200">
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block mb-2 text-sm font-semibold text-gray-300">
              Email address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 rounded-lg bg-gray-900/50 border border-accent-light focus:border-accent outline-none focus:ring-2 focus:ring-orange-400/20 transition"
              placeholder="you@example.com"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full text-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Sending link..." : "Send reset link"}
          </button>
        </form>

        <div className="mt-6 text-sm text-gray-300 flex justify-between">
          <Link
            to="/login"
            className="text-orange-400 hover:text-orange-300 font-semibold"
          >
            Back to login
          </Link>
          <Link
            to="/signup"
            className="text-gray-400 hover:text-gray-200 font-semibold"
          >
            Create an account
          </Link>
        </div>
      </motion.div>
    </div>
  );
}

