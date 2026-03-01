import React, { useState } from "react";
import { useSearchParams, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import api from "../../utils/api";

const passwordMeetsPolicy = (pwd) => {
  if (!pwd || pwd.length < 8) return false;
  if (!/[A-Z]/.test(pwd)) return false;
  if (!/[a-z]/.test(pwd)) return false;
  if (!/\d/.test(pwd)) return false;
  if (!/[^A-Za-z0-9]/.test(pwd)) return false;
  return true;
};

export default function ResetPassword() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const token = searchParams.get("token");

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!token) {
      setError("Reset token is missing or invalid.");
      return;
    }
    if (!passwordMeetsPolicy(password)) {
      setError(
        "Password must be at least 8 characters and include uppercase, lowercase, number, and special character."
      );
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      const res = await api.post("/users/auth/reset-password", {
        token,
        password,
      });
      setSuccess(res.data?.message || "Password reset successful.");
      setTimeout(() => navigate("/login"), 2500);
    } catch (err) {
      console.error("Reset password error:", err);
      setError(
        err.response?.data?.message ||
          "Could not reset password. The link may be expired or already used."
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

        <h2 className="text-3xl font-bold mb-2">Set a new password</h2>
        <p className="text-gray-400 mb-6">
          Choose a strong password to secure your account.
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
              New password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 rounded-lg bg-gray-900/50 border border-accent-light focus:border-accent outline-none focus:ring-2 focus:ring-orange-400/20 transition"
              placeholder="Minimum 8 characters"
            />
            <p className="mt-1 text-xs text-gray-400">
              Must include uppercase, lowercase, number, and special character.
            </p>
          </div>

          <div>
            <label className="block mb-2 text-sm font-semibold text-gray-300">
              Confirm password
            </label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full p-3 rounded-lg bg-gray-900/50 border border-accent-light focus:border-accent outline-none focus:ring-2 focus:ring-orange-400/20 transition"
              placeholder="Re-enter password"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full text-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Updating password..." : "Reset password"}
          </button>
        </form>

        <div className="mt-6 text-sm text-gray-300">
          <Link
            to="/login"
            className="text-orange-400 hover:text-orange-300 font-semibold"
          >
            Back to login
          </Link>
        </div>
      </motion.div>
    </div>
  );
}

