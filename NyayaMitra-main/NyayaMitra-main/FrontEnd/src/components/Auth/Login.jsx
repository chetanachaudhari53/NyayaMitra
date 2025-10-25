import React, { useState, useEffect } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import api from "../../utils/api";

export default function LoginScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // Check for auth errors from redirects
  useEffect(() => {
    if (location.state?.authError) {
      setError(location.state.authError);
    }
  }, [location]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      // Login and get user data
      const loginResponse = await api.post("/users/login", { email, password });

      // Store user data from the login response
      if (loginResponse.data && loginResponse.data.user) {
        const userData = loginResponse.data.user;
        localStorage.setItem("user", JSON.stringify(userData));

        // Verify authentication immediately after login
        try {
          await api.get("/users/auth/me");
          console.log("Authentication verified successfully");
          setLoading(false);
          
          // Navigate based on user role
          if (userData.role === "lawyer") {
            navigate("/connections");
          } else {
            navigate("/chat");
          }
        } catch (authErr) {
          console.error("Auth verification failed:", authErr);
          setLoading(false);
          setError(
            "Authentication verification failed. Please try logging in again."
          );
        }
      } else {
        throw new Error("Invalid response format");
      }
    } catch (err) {
      console.error("Login error:", err);
      setLoading(false);
      setError(err.response?.data?.message || "Login failed");
    }
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <div className="min-h-screen gradient-indian text-white flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-2xl"
      >
        <div className="grid md:grid-cols-2 gap-8">
          {/* Form Side */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="gradient-card p-8 rounded-2xl border border-accent-light"
          >
            <div className="flex items-center gap-2 mb-8">
              <div className="w-10 h-10 bg-gradient-saffron rounded-lg flex items-center justify-center font-bold text-white">
                ⚖
              </div>
              <h1 className="text-2xl font-bold text-gradient-saffron">
                NyayaMitra
              </h1>
            </div>

            <h2 className="text-3xl font-bold mb-2">Welcome</h2>
            <p className="text-gray-400 mb-6">Login to your account</p>

            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-4 p-3 bg-red-500/20 border border-red-500/30 text-red-300 rounded-lg text-sm"
              >
                <span className="text-red-400 font-semibold">Warning:</span>{" "}
                {error}
              </motion.div>
            )}

            <form className="space-y-6" onSubmit={handleSubmit}>
              {/* Email */}
              <motion.div variants={containerVariants}>
                <label className="block mb-2 text-sm font-semibold text-gray-300">
                  Email Address
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                    @
                  </span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-lg bg-gray-900/50 border border-accent-light focus:border-accent outline-none focus:ring-2 focus:ring-orange-400/20 transition"
                    placeholder="your@email.com"
                    required
                  />
                </div>
              </motion.div>

              {/* Password */}
              <motion.div variants={containerVariants}>
                <label className="block mb-2 text-sm font-semibold text-gray-300">
                  Password
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                    🔒
                  </span>
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-12 py-3 rounded-lg bg-gray-900/50 border border-accent-light focus:border-accent outline-none focus:ring-2 focus:ring-orange-400/20 transition"
                    placeholder="Enter password"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-200"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </motion.div>

              {/* Remember & Forgot */}
              <motion.div
                variants={containerVariants}
                className="flex justify-between items-center text-sm"
              >
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    className="w-4 h-4 accent-orange-500"
                  />
                  <span className="text-gray-400">Remember me</span>
                </label>
                <a href="#" className="text-orange-400 hover:text-orange-300">
                  Forgot password?
                </a>
              </motion.div>

              {/* Submit Button */}
              <motion.button
                variants={containerVariants}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-primary w-full text-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                type="submit"
                disabled={loading}
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                    Logging in...
                  </span>
                ) : (
                  "Login"
                )}
              </motion.button>

              {/* Signup Link */}
              <p className="text-sm text-gray-400 text-center">
                Don't have an account?{" "}
                <Link
                  to="/signup"
                  className="text-orange-400 hover:text-orange-300 font-semibold"
                >
                  Sign up now
                </Link>
              </p>
            </form>

            {/* Demo Credentials */}
            <motion.div
              variants={containerVariants}
              className="mt-6 p-4 bg-green-500/10 border border-green-500/30 rounded-lg text-sm"
            >
              <p className="text-green-300 font-semibold mb-2">Demo Account:</p>
              <p className="text-green-200 text-xs">Email: demo@example.com</p>
              <p className="text-green-200 text-xs">Pass: demo123</p>
            </motion.div>
          </motion.div>

          {/* Info Side */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.2 }}
            className="hidden md:flex flex-col justify-center"
          >
            <div className="mb-8">
              <h3 className="text-3xl font-bold mb-6">
                Legal Help, One Click Away
              </h3>

              {/* Features List */}
              <div className="space-y-4 mb-8">
                {[
                  {
                    icon: "⚡",
                    title: "Instant Answers",
                    desc: "Get legal answers in seconds",
                  },
                  {
                    icon: "🌐",
                    title: "Multilingual",
                    desc: "English, Hindi, Marathi support",
                  },
                  {
                    icon: "👨‍⚖️",
                    title: "Real Lawyers",
                    desc: "Connect with verified experts",
                  },
                  {
                    icon: "🔒",
                    title: "Confidential",
                    desc: "Your information stays secure",
                  },
                ].map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + idx * 0.1 }}
                    className="flex gap-3"
                  >
                    <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-orange-400">
                        {item.title}
                      </h4>
                      <p className="text-gray-400 text-sm">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
