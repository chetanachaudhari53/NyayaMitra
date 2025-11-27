import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import api from "../utils/api";
import { useLanguage } from "../context/LanguageContext";

export default function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [user, setUser] = useState(null);
  const { language, setLanguage, t } = useLanguage();
  const role = user?.role || "guest";

  useEffect(() => {
    const getUser = () => {
      if (typeof window !== "undefined") {
        const userData = localStorage.getItem("user");
        setUser(userData ? JSON.parse(userData) : null);
      }
    };

    getUser();
    const handleStorageChange = () => getUser();
    window.addEventListener("storage", handleStorageChange);
    
    const checkUserInterval = setInterval(getUser, 300);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      clearInterval(checkUserInterval);
    };
  }, []);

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
      localStorage.removeItem("user");
      localStorage.removeItem("authToken");
      
      setIsOpen(false);
      
      navigate("/login", { replace: true });
    }
  };

  const navLinks = role === "admin"
    ? [
        { to: "/admin", label: "🔧 Admin", highlight: true },
        { to: "/chat", label: t("chat") },
      ]
    : role === "lawyer" 
    ? [
        { to: "/connections", label: t("connections") },
        { to: "/chat", label: t("chat") },
      ]
    : user 
    ? [
        { to: "/features", label: t("features") },
        { to: "/lawyers", label: t("lawyers") },
        { to: "/connections", label: t("connections") },
        { to: "/chat", label: "AI" },
      ]
    : [
        { to: "/features", label: t("features") },
        { to: "/lawyers", label: t("lawyers") },
        { to: "/about", label: t("about") },
        { to: "/faq", label: "FAQ" },
      ];

  return (
    <header className="fixed top-0 w-full z-50 bg-gradient-to-b from-black/60 to-black/20 backdrop-blur-md border-b border-accent-light/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-gradient-saffron rounded-lg flex items-center justify-center font-bold text-sm text-black group-hover:shadow-lg transition">
              N
            </div>
            <span className="text-xl font-bold text-gradient-saffron hidden sm:inline">NyayaMitra</span>
          </Link>
        </motion.div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-1 items-center">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`px-3 py-2 rounded-lg transition text-sm font-medium ${
                link.highlight
                  ? "text-orange-400 hover:bg-orange-400/20 bg-orange-400/10"
                  : "text-gray-300 hover:text-orange-400 hover:bg-orange-400/10"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right Section */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setLangOpen(!langOpen)}
              className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-lg text-gray-300 hover:text-orange-400 hover:bg-orange-400/10 transition text-sm font-medium"
            >
              {language.toUpperCase()}
            </motion.button>
            {langOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute right-0 mt-2 bg-gray-900 border border-orange-400/30 rounded-lg overflow-hidden z-50 min-w-max"
              >
                {[
                  { code: "en", label: "English" },
                  { code: "hi", label: "हिंदी" },
                  { code: "mr", label: "मराठी" },
                ].map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => {
                      setLanguage(lang.code);
                      setLangOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2 transition ${
                      language === lang.code
                        ? "bg-orange-500 text-white"
                        : "hover:bg-orange-500/10 text-gray-300"
                    }`}
                  >
                    {lang.label}
                  </button>
                ))}
              </motion.div>
            )}
          </div>

          {user ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex items-center gap-3"
            >
              <div className="hidden sm:block text-right">
                <p className="text-sm font-semibold text-white">{user.name}</p>
                <p className="text-xs text-gray-400 capitalize">{user.role}</p>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={logout}
                className="px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg font-semibold text-sm transition"
              >
                {t("logout")}
              </motion.button>
            </motion.div>
          ) : (
            <div className="hidden md:flex gap-2">
              <Link
                to="/login"
                className="px-4 py-2 text-orange-400 border border-orange-400/30 hover:border-orange-400 rounded-lg font-semibold text-sm transition"
              >
                {t("login")}
              </Link>
              <Link
                to="/signup"
                className="px-4 py-2 bg-gradient-saffron text-black rounded-lg font-semibold text-sm hover:shadow-lg transition"
              >
                {t("signup")}
              </Link>
            </div>
          )}

          {/* Mobile Menu Button */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-lg hover:bg-orange-500/10 transition"
          >
            <span
              className={`h-0.5 w-6 bg-orange-400 transition-all ${
                isOpen ? "rotate-45 translate-y-2" : ""
              }`}
            ></span>
            <span
              className={`h-0.5 w-6 bg-orange-400 transition-all ${
                isOpen ? "opacity-0" : ""
              }`}
            ></span>
            <span
              className={`h-0.5 w-6 bg-orange-400 transition-all ${
                isOpen ? "-rotate-45 -translate-y-2" : ""
              }`}
            ></span>
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      <motion.div
        initial={false}
        animate={isOpen ? { opacity: 1, height: "auto" } : { opacity: 0, height: 0 }}
        transition={{ duration: 0.3 }}
        className="md:hidden overflow-hidden bg-black/80 border-t border-accent-light/10 backdrop-blur-md"
      >
        <div className="px-6 py-4 space-y-3">
          <div className="border-b border-accent-light/10 pb-3 mb-3">
            <label className="text-xs text-gray-400 uppercase tracking-wider">
              {t("language")}
            </label>
            <div className="grid grid-cols-3 gap-2 mt-2">
              {[
                { code: "en", label: "English" },
                { code: "hi", label: "हिंदी" },
                { code: "mr", label: "मराठी" },
              ].map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => setLanguage(lang.code)}
                  className={`px-3 py-2 rounded-lg text-xs font-semibold transition ${
                    language === lang.code
                      ? "bg-orange-500 text-white"
                      : "bg-gray-800 text-gray-300 hover:bg-orange-500/20"
                  }`}
                >
                  {lang.label}
                </button>
              ))}
            </div>
          </div>

          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setIsOpen(false)}
              className="block px-4 py-2 rounded-lg text-gray-300 hover:text-orange-400 hover:bg-orange-400/10 transition font-medium"
            >
              {link.label}
            </Link>
          ))}

          {!user && (
            <div className="pt-3 mt-3 border-t border-accent-light/10 space-y-2">
              <Link
                to="/login"
                onClick={() => setIsOpen(false)}
                className="block px-4 py-2 text-center rounded-lg text-orange-400 border border-orange-400/30 hover:border-orange-400 font-semibold transition"
              >
                {t("login")}
              </Link>
              <Link
                to="/signup"
                onClick={() => setIsOpen(false)}
                className="block px-4 py-2 text-center bg-gradient-saffron text-black rounded-lg font-semibold hover:shadow-lg transition"
              >
                {t("signup")}
              </Link>
            </div>
          )}

          {user && (
            <div className="pt-3 mt-3 border-t border-accent-light/10">
              <button
                onClick={logout}
                className="w-full px-4 py-2 bg-red-500/20 text-red-400 border border-red-500/30 hover:bg-red-500/30 rounded-lg font-semibold transition"
              >
                {t("logout")}
              </button>
            </div>
          )}
        </div>
      </motion.div>
    </header>
  );
}
