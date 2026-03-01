import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import api from "../../utils/api";

export default function SignupScreen() {
  const navigate = useNavigate();
  const [role, setRole] = useState("user");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [specialization, setSpecialization] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});

  const validate = () => {
    const errors = {};
    if (!name) errors.name = "Required";
    if (!email) errors.email = "Required";
    if (!password) errors.password = "Required";
    if (role === "lawyer" && !specialization) errors.specialization = "Required";
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      await api.post("/users/signup", { name, email, password, role, specialization });
      const msg = role === "lawyer"
        ? "Registration successful! Awaiting admin approval for lawyer accounts."
        : "Registration successful! You may now log in.";
      navigate("/login", { state: { message: msg } });
    } catch (err) {
      setError(err.response?.data?.message || "Failed");
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4 pt-24 pb-12">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-lg">
        <div className="bg-gray-900 border border-accent-light/20 rounded-3xl p-8 md:p-10 shadow-2xl">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-black text-gradient-saffron">Join NyayaMitra</h2>
            <p className="text-gray-400 mt-2">Create your account</p>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-8">
            <button
              onClick={() => setRole("user")}
              className={`py-4 rounded-xl border transition-all duration-300 flex flex-col items-center gap-2 ${role === "user" ? "bg-gradient-saffron text-black border-orange-500 shadow-xl shadow-orange-500/20" : "bg-black/40 border-gray-800 text-white hover:border-gray-700 hover:bg-white/5"}`}
            >
              <span className="text-xl">👤</span>
              <span className="text-[10px] font-black uppercase tracking-widest">Citizen</span>
            </button>
            <button
              onClick={() => setRole("lawyer")}
              className={`py-4 rounded-xl border transition-all duration-300 flex flex-col items-center gap-2 ${role === "lawyer" ? "bg-gradient-saffron text-black border-orange-500 shadow-xl shadow-orange-500/20" : "bg-black/40 border-gray-800 text-white hover:border-gray-700 hover:bg-white/5"}`}
            >
              <span className="text-xl">👨‍⚖️</span>
              <span className="text-[10px] font-black uppercase tracking-widest">Lawyer</span>
            </button>
          </div>

          {error && <div className="mb-6 p-3 bg-red-500/10 border border-red-500/30 text-red-400 rounded-xl text-xs font-bold text-center">{error}</div>}

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 bg-black border border-gray-800 rounded-xl focus:border-orange-500 outline-none text-white transition"
            />
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 bg-black border border-gray-800 rounded-xl focus:border-orange-500 outline-none text-white transition"
            />
            {role === "lawyer" && (
              <input
                placeholder="Specialization"
                value={specialization}
                onChange={(e) => setSpecialization(e.target.value)}
                className="w-full px-4 py-3 bg-black border border-gray-800 rounded-xl focus:border-orange-500 outline-none text-white transition"
              />
            )}
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 bg-black border border-gray-800 rounded-xl focus:border-orange-500 outline-none text-white transition"
            />
            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-gradient-saffron text-black font-black rounded-xl hover:scale-[1.02] transition shadow-lg mt-4 disabled:opacity-50"
            >
              {loading ? "CREATING ACCOUNT..." : "GET STARTED"}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-gray-800 text-center text-xs text-gray-400">
            Already registered? <Link to="/login" className="text-orange-400 font-bold hover:underline">Sign in</Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
