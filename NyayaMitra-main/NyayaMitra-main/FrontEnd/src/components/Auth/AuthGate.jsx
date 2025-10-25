import React, { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import api from "../../utils/api";

export default function AuthGate({ children }) {
  const [loading, setLoading] = useState(true);
  const [authed, setAuthed] = useState(false);
  const [error, setError] = useState(null);
  const [retryCount, setRetryCount] = useState(0);
  const MAX_RETRIES = 2;

  useEffect(() => {
    const check = async () => {
      try {
        // Check if we have a user in localStorage
        const userStr = localStorage.getItem("user");
        if (!userStr) {
          console.log("No user found in localStorage");
          setAuthed(false);
          setLoading(false);
          return;
        }

        // Verify with backend
        const response = await api.get("/users/auth/me");
        if (response.data && response.data.user) {
          // Update user data in localStorage with fresh data
          localStorage.setItem("user", JSON.stringify(response.data.user));
          setAuthed(true);
          setError(null); // Clear any previous errors
        } else {
          setAuthed(false);
          setError("Invalid response from server");
        }
      } catch (err) {
        console.error("Auth check failed:", err);

        // If we haven't exceeded max retries, try again after a short delay
        if (retryCount < MAX_RETRIES) {
          console.log(`Retry attempt ${retryCount + 1}/${MAX_RETRIES}`);
          setRetryCount((prev) => prev + 1);
          setTimeout(() => check(), 1000); // Wait 1 second before retrying
          return; // Don't update state yet
        }

        setAuthed(false);
        setError(err.response?.data?.message || "Authentication failed");
        // Clear invalid user data
        localStorage.removeItem("user");
      } finally {
        if (retryCount >= MAX_RETRIES || authed) {
          setLoading(false);
        }
      }
    };

    check();
  }, [retryCount, authed]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="p-6 text-center">
          <div className="w-12 h-12 border-4 border-orange-500/30 border-t-orange-500 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-400">
            Verifying authentication
            {retryCount > 0 ? ` (retry ${retryCount}/${MAX_RETRIES})` : ""}...
          </p>
        </div>
      </div>
    );
  }

  if (!authed) {
    return <Navigate to="/login" replace state={{ authError: error }} />;
  }

  return children;
}
