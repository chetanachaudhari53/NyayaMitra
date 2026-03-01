import React, { useEffect, useState } from "react";
import { useSearchParams, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import api from "../../utils/api";

export default function ActivateAccount() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [message, setMessage] = useState("");

  const token = searchParams.get("token");

  useEffect(() => {
    if (!token) {
      setStatus("error");
      setMessage("Activation token is missing or invalid.");
      return;
    }

    const activate = async () => {
      setStatus("loading");
      setMessage("");
      try {
        const res = await api.post("/users/auth/activate", { token });
        setStatus("success");
        setMessage(res.data?.message || "Account activated successfully.");
        setTimeout(() => navigate("/login"), 2500);
      } catch (err) {
        console.error("Activation error:", err);
        setStatus("error");
        setMessage(
          err.response?.data?.message ||
            "Activation failed. The link may be expired or already used."
        );
      }
    };

    activate();
  }, [token, navigate]);

  const isLoading = status === "loading";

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

        <h2 className="text-3xl font-bold mb-2">Activate your account</h2>
        <p className="text-gray-400 mb-6">
          We&apos;re verifying your activation link. This will only take a
          moment.
        </p>

        {isLoading && (
          <div className="flex items-center gap-3 text-sm text-gray-300 mb-4">
            <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
            Verifying activation token...
          </div>
        )}

        {status === "success" && (
          <div className="mb-4 p-4 bg-green-500/15 border border-green-500/40 rounded-lg text-sm text-green-200">
            {message}
          </div>
        )}

        {status === "error" && (
          <div className="mb-4 p-4 bg-red-500/15 border border-red-500/40 rounded-lg text-sm text-red-200">
            {message}
          </div>
        )}

        <div className="mt-6 text-sm text-gray-300">
          <p>
            You can safely close this page, or{" "}
            <Link
              to="/login"
              className="text-orange-400 hover:text-orange-300 font-semibold"
            >
              go to login
            </Link>
            .
          </p>
        </div>
      </motion.div>
    </div>
  );
}

