import React, { useState, useEffect } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import api from "../../utils/api";
import { useAuth } from "../../context/AuthContext";

export default function LoginScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const [role, setRole] = useState(location.state?.role || "user");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (location.state?.authError) {
      setError(location.state.authError);
    }
    if (location.state?.message) {
      setError(location.state.message); // reuse error area for info
    }
  }, [location]);

  const validate = () => {
    const errors = {};
    if (!email) {
      errors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      errors.email = "Email is invalid";
    }
    if (!password) {
      errors.password = "Password is required";
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!validate()) return;
    setLoading(true);
    try {
      const loginResponse = await api.post("/users/login", { email, password, role }); // include selected role for clarity
      if (loginResponse.data && loginResponse.data.user) {
        const userData = loginResponse.data.user;
        if (userData.role && userData.role !== role) {
          // mismatch between selected and actual account
          setError(`You selected '${role}' but your account is a '${userData.role}'.`);
          setLoading(false);
          return;
        }
        login(userData);
        try {
          await api.get("/users/auth/me");
          setLoading(false);
          if (userData.role === "admin") navigate("/admin");
          else navigate("/dashboard");
        } catch (authErr) {
          setLoading(false);
          setError("Authentication verification failed.");
        }
      } else {
        throw new Error("Invalid response format");
      }
    } catch (err) {
      setLoading(false);
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4 pt-20">
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="w-full max-w-md">
        <div className="bg-gray-900 border border-accent-light/20 rounded-3xl p-8 shadow-2xl">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-black text-gradient-saffron">Welcome Back</h2>
            <p className="text-gray-400 mt-2">Login to your account</p>
          </div>

          {/* role toggle */}
          <div className="flex p-1 bg-black/50 rounded-xl mb-3 border border-accent-light/10">
            {[
              { key: "user", label: "👤 USER" },
              { key: "lawyer", label: "👨‍⚖️ LAWYER" },
              { key: "admin", label: "🔧 ADMIN" },
            ].map((opt) => (
              <button
                key={opt.key}
                type="button"
                onClick={() => setRole(opt.key)}
                className={`flex-1 py-2 text-[10px] font-black rounded-lg transition-all duration-300 flex items-center justify-center
                  ${role === opt.key
                    ? "bg-gradient-saffron text-black shadow-lg shadow-orange-500/20"
                    : "text-white hover:text-white hover:bg-white/10"}`}
              >
                {opt.label}
              </button>
            ))}
          </div>
          <p className="text-xs text-center text-gray-300 mb-4">
            Logging in as <span className="font-semibold uppercase">{role}</span>
          </p>

          {error && <div className="mb-6 p-3 bg-red-500/10 border border-red-500/30 text-red-400 rounded-xl text-xs font-bold">{error}</div>}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 bg-black border border-gray-800 rounded-xl focus:border-orange-500 outline-none text-white transition"
                placeholder="name@example.com"
              />
            </div>
            <div>
              <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Password</label>
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-black border border-gray-800 rounded-xl focus:border-orange-500 outline-none text-white transition"
                placeholder="••••••••"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-gradient-saffron text-black font-black rounded-xl hover:scale-[1.02] transition shadow-lg shadow-orange-500/10 disabled:opacity-50"
            >
              {loading ? "AUTHENTICATING..." : "SIGN IN"}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-gray-800 text-center">
            <p className="text-gray-400 text-xs">
              New to NyayaMitra? <Link to="/signup" className="text-orange-400 font-bold hover:underline">Create account</Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
