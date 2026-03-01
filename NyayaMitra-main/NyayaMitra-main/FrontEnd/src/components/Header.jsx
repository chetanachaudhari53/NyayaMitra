import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import api from "../utils/api";
import { useLanguage } from "../context/LanguageContext";
import { useAuth } from "../context/AuthContext";

export default function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const { user, logout: authLogout } = useAuth();
  const { language, setLanguage, t } = useLanguage();
  const role = user?.role || "guest";

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const logout = async () => {
    try {
      const response = await api.post("/users/auth/logout");
      console.log("Logout successful:", response.data);
    } catch (error) {
      console.error("Logout API error:", error);
    } finally {
      authLogout();
      setIsOpen(false);
      navigate("/login", { replace: true });
    }
  };

  const navLinks = role === "admin"
    ? [{ to: "/admin", label: "🔧 Admin" }]
    : role === "lawyer"
    ? [
        { to: "/connections", label: "🤝 Requests" },
        { to: "/chat", label: "💬 Chat" },
        { to: "/about", label: t("about") },
      ]
    : [
        { to: "/features", label: t("features") },
        { to: "/lawyers", label: t("lawyers") },
        { to: "/chat", label: t("chat") },
        { to: "/about", label: t("about") },
      ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-accent-light/10 h-20 flex items-center">
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-gradient-saffron rounded-xl flex items-center justify-center text-black font-black text-xl shadow-lg">
            N
          </div>
          <span className="text-2xl font-black tracking-tighter text-white">
            Nyaya<span className="text-orange-400">Mitra</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`text-sm font-bold transition-colors ${
                location.pathname === link.to
                  ? "text-orange-400"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-4">
          {/* Language Toggle */}
          <div className="relative">
            <button
              onClick={() => setLangOpen(!langOpen)}
              className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-900 border border-gray-800 text-xs font-bold text-gray-300 hover:text-white transition"
            >
              🌐 {language.toUpperCase()}
            </button>
            {langOpen && (
              <div className="absolute right-0 mt-2 w-32 bg-gray-900 border border-gray-800 rounded-xl shadow-2xl p-1 z-50">
                {["en", "hi", "mr"].map((lang) => (
                  <button
                    key={lang}
                    onClick={() => {
                      setLanguage(lang);
                      setLangOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2 text-xs font-bold rounded-lg transition ${
                      language === lang
                        ? "bg-orange-500 text-black"
                        : "text-gray-400 hover:bg-gray-800"
                    }`}
                  >
                    {lang === "en" ? "English" : lang === "hi" ? "हिंदी" : "मराठी"}
                  </button>
                ))}
              </div>
            )}
          </div>

          {user ? (
            <div className="flex items-center gap-4">
              <div className="hidden sm:block text-right">
                <p className="text-xs font-black text-white leading-tight">{user.name}</p>
                <p className="text-[10px] text-orange-400 font-bold uppercase tracking-widest">{user.role}</p>
              </div>
              <button
                onClick={logout}
                className="px-4 py-2 bg-gray-900 hover:bg-gray-800 text-white rounded-lg font-black text-xs transition border border-gray-700"
              >
                {t("logout")}
              </button>
            </div>
          ) : (
            <div className="hidden lg:flex gap-3">
              <Link
                to="/login"
                state={{ role: "user" }}
                className="px-4 py-2 text-gray-400 hover:text-white font-black text-xs transition"
              >
                {t("login")}
              </Link>
              <Link
                to="/signup"
                className="px-4 py-2 bg-gradient-saffron text-black rounded-lg font-black text-xs transition shadow-lg"
              >
                {t("signup")}
              </Link>
            </div>
          )}

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-white"
          >
            {isOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden absolute top-20 left-0 right-0 bg-gray-900 border-b border-gray-800 p-6 z-50">
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setIsOpen(false)}
                className="text-lg font-bold text-gray-300 hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          
          {!user && (
            <div className="pt-6 mt-6 border-t border-gray-800 flex flex-col gap-3">
              <Link
                to="/login"
                onClick={() => setIsOpen(false)}
                className="w-full py-3 text-center bg-gray-800 text-white rounded-xl font-bold"
              >
                {t("login")}
              </Link>
              <Link
                to="/signup"
                onClick={() => setIsOpen(false)}
                className="w-full py-3 text-center bg-gradient-saffron text-black rounded-xl font-bold"
              >
                {t("signup")}
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
