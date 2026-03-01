import React, { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import api from "../../utils/api";
import { useAuth } from "../../context/AuthContext";

export default function AuthGate({ children }) {
  const { user, setUser, logout, loading: authLoading } = useAuth();
  const [loading, setLoading] = useState(true);
  const [authed, setAuthed] = useState(false);
  const [error, setError] = useState(null);
  const [retryCount, setRetryCount] = useState(0);
  const MAX_RETRIES = 2;

  useEffect(() => {
    const check = async () => {
      try {
        // Check if we have a user in context
        const storedUser = localStorage.getItem("user");
        if (!storedUser) {
          console.log("No user found in localStorage");
          setAuthed(false);
          setLoading(false);
          return;
        }

        // Verify with backend
        const response = await api.get("/users/auth/me");
        if (response.data && response.data.user) {
          // Update user data in context with fresh data
          setUser(response.data.user);
          localStorage.setItem("user", JSON.stringify(response.data.user));
          setAuthed(true);
          setError(null);
        } else {
          setAuthed(false);
          setError("Invalid response from server");
          logout();
        }
      } catch (err) {
        console.error("Auth check failed:", err);

        if (retryCount < MAX_RETRIES) {
          console.log(`Retry attempt ${retryCount + 1}/${MAX_RETRIES}`);
          setRetryCount((prev) => prev + 1);
          return;
        }

        setAuthed(false);
        setError(err.response?.data?.message || "Authentication failed");
        logout();
      } finally {
        setLoading(false);
      }
    };

    if (!authLoading) {
      check();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [retryCount, authLoading]);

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
