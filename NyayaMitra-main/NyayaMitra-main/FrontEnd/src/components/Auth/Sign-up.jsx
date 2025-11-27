import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import api from "../../utils/api";

export default function SignupScreen() {
  const [role, setRole] = useState("user");
  const [language, setLanguage] = useState("en");
  const [location, setLocation] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [specialization, setSpecialization] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    // Validation
    if (!name.trim()) {
      setError("Please enter your full name");
      setLoading(false);
      return;
    }
    if (!email.trim()) {
      setError("Please enter your email address");
      setLoading(false);
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      setLoading(false);
      return;
    }
    if (!location.trim()) {
      setError("Please enter your city or location");
      setLoading(false);
      return;
    }
    
    if (role === "lawyer") {
      if (!phone.trim()) {
        setError("Phone number is required for lawyer registration");
        setLoading(false);
        return;
      }
      if (!specialization.trim()) {
        setError("Please specify your legal specialization");
        setLoading(false);
        return;
      }
    }

    try {
      const res = await api.post("/users/signup", {
        name,
        email,
        password,
        phone,
        role,
        language,
        location,
        specialization: role === "lawyer" ? specialization : undefined,
      });
      console.log("Signup success:", res.data);
      setSuccess(role === "lawyer" 
        ? "✓ Signup successful! Your application has been submitted to admin for review." 
        : "✓ Signup successful! Redirecting to login...");
      setTimeout(() => navigate("/login"), 2000);
    } catch (err) {
      console.error("Signup failed:", err);
      
      if (err.code === 'ERR_NETWORK') {
        setError("Cannot connect to server. Please ensure backend is running.");
      } else if (err.response?.status === 400) {
        setError(err.response?.data?.message || "Invalid input provided");
      } else if (err.response?.status === 500) {
        setError("Server error: " + (err.response?.data?.error || "Please try again later"));
      } else {
        setError(err.response?.data?.message || err.message || "Network error occurred");
      }
    } finally {
      setLoading(false);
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
    <div className="min-h-screen gradient-indian flex items-center justify-center p-4">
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
            className="gradient-card p-8 rounded-xl border border-accent-light"
            style={{ boxShadow: "0 4px 16px rgba(0,0,0,0.08)" }}
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-gradient-saffron rounded-lg flex items-center justify-center text-white font-semibold text-sm">
                ⚖
              </div>
              <h1 className="text-2xl font-bold text-gradient-saffron">NyayaMitra</h1>
            </div>

            <h2 className="text-3xl font-bold mb-2" style={{ color: "var(--light-text)" }}>Create Account</h2>
            <p className="text-medium-gray mb-8">Join to access expert legal guidance</p>

            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-4 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm"
              >
                {error}
              </motion.div>
            )}

            {success && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-4 p-4 bg-green-50 border border-green-200 text-green-700 rounded-lg text-sm"
              >
                {success}
              </motion.div>
            )}

            <form className="space-y-5" onSubmit={handleSignup}>
              {/* Name */}
              <motion.div variants={containerVariants}>
                <label className="block mb-2 text-sm font-semibold" style={{ color: "var(--light-text)" }}>
                  Full Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full p-3 rounded-lg border border-accent-light focus:border-accent outline-none transition"
                  style={{
                    backgroundColor: "var(--soft-gray)",
                    color: "var(--light-text)",
                    focusBorderColor: "var(--primary-gold)"
                  }}
                  placeholder="Your full name"
                  required
                />
              </motion.div>

              {/* Email */}
              <motion.div variants={containerVariants}>
                <label className="block mb-2 text-sm font-semibold" style={{ color: "var(--light-text)" }}>
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full p-3 rounded-lg border border-accent-light focus:border-accent outline-none transition"
                  style={{
                    backgroundColor: "var(--soft-gray)",
                    color: "var(--light-text)"
                  }}
                  placeholder="name@example.com"
                  required
                />
              </motion.div>

              {/* Password */}
              <motion.div variants={containerVariants}>
                <label className="block mb-2 text-sm font-semibold" style={{ color: "var(--light-text)" }}>
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full p-3 rounded-lg border border-accent-light focus:border-accent outline-none transition"
                  style={{
                    backgroundColor: "var(--soft-gray)",
                    color: "var(--light-text)"
                  }}
                  placeholder="Minimum 6 characters"
                  required
                />
              </motion.div>

              {/* Phone */}
              <motion.div variants={containerVariants}>
                <label className="block mb-2 text-sm font-semibold" style={{ color: "var(--light-text)" }}>
                  Phone Number {role === "lawyer" && "(Required for lawyers)"}
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full p-3 rounded-lg border border-accent-light focus:border-accent outline-none transition"
                  style={{
                    backgroundColor: "var(--soft-gray)",
                    color: "var(--light-text)"
                  }}
                  placeholder="+91 98765 43210"
                  required={role === "lawyer"}
                />
              </motion.div>

              {/* Role */}
              <motion.div variants={containerVariants}>
                <label className="block mb-3 text-sm font-semibold" style={{ color: "var(--light-text)" }}>
                  Account Type
                </label>
                <div className="flex gap-3">
                  {[
                    { value: "user", label: "Individual", desc: "Seek legal advice" },
                    { value: "lawyer", label: "Lawyer", desc: "Provide services" },
                  ].map((opt) => (
                    <label
                      key={opt.value}
                      className={`flex-1 p-3 rounded-lg border cursor-pointer transition ${
                        role === opt.value
                          ? "border-primary-gold"
                          : "border-accent-light hover:border-accent"
                      }`}
                      style={{
                        backgroundColor: role === opt.value ? "rgba(200, 150, 93, 0.08)" : "transparent"
                      }}
                    >
                      <input
                        type="radio"
                        name="role"
                        value={opt.value}
                        checked={role === opt.value}
                        onChange={() => setRole(opt.value)}
                        className="hidden"
                      />
                      <div className="font-semibold" style={{ color: "var(--light-text)" }}>{opt.label}</div>
                      <div className="text-xs mt-1" style={{ color: "var(--medium-gray)" }}>{opt.desc}</div>
                    </label>
                  ))}
                </div>
              </motion.div>

              {/* Language */}
              <motion.div variants={containerVariants}>
                <label className="block mb-3 text-sm font-semibold" style={{ color: "var(--light-text)" }}>
                  Preferred Language
                </label>
                <div className="flex gap-2">
                  {[
                    { value: "en", label: "English" },
                    { value: "hi", label: "Hindi" },
                    { value: "mr", label: "Marathi" },
                  ].map((lang) => (
                    <label
                      key={lang.value}
                      className={`flex-1 p-2 rounded-lg border cursor-pointer text-center text-sm font-medium transition ${
                        language === lang.value
                          ? "border-primary-gold"
                          : "border-accent-light hover:border-accent"
                      }`}
                      style={{
                        backgroundColor: language === lang.value ? "rgba(200, 150, 93, 0.08)" : "transparent",
                        color: language === lang.value ? "var(--primary-gold)" : "var(--light-text)"
                      }}
                    >
                      <input
                        type="radio"
                        name="language"
                        value={lang.value}
                        checked={language === lang.value}
                        onChange={() => setLanguage(lang.value)}
                        className="hidden"
                      />
                      {lang.label}
                    </label>
                  ))}
                </div>
              </motion.div>

              {/* Location */}
              <motion.div variants={containerVariants}>
                <label className="block mb-2 text-sm font-semibold" style={{ color: "var(--light-text)" }}>
                  City/Location
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full p-3 rounded-lg border border-accent-light focus:border-accent outline-none transition"
                  style={{
                    backgroundColor: "var(--soft-gray)",
                    color: "var(--light-text)"
                  }}
                  placeholder="e.g., Mumbai, Bangalore, Delhi"
                  required
                />
              </motion.div>

              {/* Specialization (for lawyers only) */}
              {role === "lawyer" && (
                <motion.div variants={containerVariants}>
                  <label className="block mb-2 text-sm font-semibold" style={{ color: "var(--light-text)" }}>
                    Legal Specialization
                  </label>
                  <select
                    value={specialization}
                    onChange={(e) => setSpecialization(e.target.value)}
                    className="w-full p-3 rounded-lg border border-accent-light focus:border-accent outline-none transition"
                    style={{
                      backgroundColor: "var(--soft-gray)",
                      color: "var(--light-text)"
                    }}
                    required
                  >
                    <option value="">Select a specialization</option>
                    <option value="Family Law">Family Law</option>
                    <option value="Corporate Law">Corporate Law</option>
                    <option value="Criminal Law">Criminal Law</option>
                    <option value="Real Estate">Real Estate</option>
                    <option value="Labor Law">Labor Law</option>
                    <option value="Tax Law">Tax Law</option>
                    <option value="Intellectual Property">Intellectual Property</option>
                    <option value="Immigration Law">Immigration Law</option>
                    <option value="Banking & Finance">Banking & Finance</option>
                    <option value="Other">Other</option>
                  </select>
                </motion.div>
              )}

              {/* Submit Button */}
              <motion.button
                variants={containerVariants}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="btn-primary w-full text-lg font-semibold disabled:opacity-60 disabled:cursor-not-allowed mt-7"
                type="submit"
                disabled={loading}
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Creating account...
                  </span>
                ) : (
                  "Create Account"
                )}
              </motion.button>

              {/* Login Link */}
              <p className="text-sm text-center mt-5" style={{ color: "var(--medium-gray)" }}>
                Already have an account?{" "}
                <Link to="/login" className="font-semibold hover:font-bold transition" style={{ color: "var(--primary-gold)" }}>
                  Log In
                </Link>
              </p>
            </form>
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
              <h3 className="text-3xl font-bold mb-6" style={{ color: "var(--light-text)" }}>Why NyayaMitra?</h3>
              <ul className="space-y-5">
                {[
                  { title: "Multiple Languages", desc: "Support in English, Hindi, and Marathi" },
                  { title: "Expert Guidance", desc: "Verified lawyers and AI assistance" },
                  { title: "Quick Solutions", desc: "Fast legal help available 24/7" },
                  { title: "Secure & Private", desc: "Your information is fully protected" },
                ].map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + idx * 0.1 }}
                    className="flex gap-4"
                  >
                    <div className="w-8 h-8 rounded-full bg-gradient-saffron flex items-center justify-center flex-shrink-0 text-white font-semibold text-sm">
                      {idx + 1}
                    </div>
                    <div>
                      <h4 className="font-semibold" style={{ color: "var(--light-text)" }}>{item.title}</h4>
                      <p className="text-sm mt-1" style={{ color: "var(--medium-gray)" }}>{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </ul>
            </div>

            
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
