import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "./context/LanguageContext";
import { PresenceProvider } from "./context/PresenceContext";
import { AuthProvider } from "./context/AuthContext";
import LoginScreen from "./components/Auth/Login";
import SignupScreen from "./components/Auth/Sign-up";
import ActivateAccount from "./components/Auth/Activate";
import ForgotPassword from "./components/Auth/ForgotPassword";
import ResetPassword from "./components/Auth/ResetPassword";
import ChatScreen from "./components/ChatScreen";
import LawyerConnectScreen from "./components/LawyerConsent";
import Landing from "./pages/Landing";
import About from "./pages/About";
import Features from "./pages/Features";
import FAQ from "./pages/FAQ";
import Contact from "./pages/Contact";
import Connections from "./pages/Connections";
import Header from "./components/Header";
import AuthGate from "./components/Auth/AuthGate";
import Lawyers from "./pages/Lawyers";
import AdminDashboard from "./pages/AdminDashboard";
import Dashboard from "./pages/Dashboard";
import ScrollToTop from "./components/ScrollToTop";
import { useAuth } from "./context/AuthContext";
import { Navigate } from "react-router-dom";

function RoleGate({ children, allowedRoles }) {
  const { user, loading } = useAuth();
  
  if (loading) return null;
  if (!user) return <Navigate to="/login" replace />;
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // Redirect to their respective dashboard/home if role not allowed
    return <Navigate to="/dashboard" replace />;
  }
  return children;
}

function App() {
  return (
    <AuthProvider>
      <LanguageProvider>
        <PresenceProvider>
          <Router>
            <ScrollToTop />
            <div className="min-h-screen w-full bg-black text-white">
              <Header />
              <Routes>
                {/* Public routes */}
                <Route path="/" element={<Landing />} />
                <Route path="/about" element={<About />} />
                <Route path="/features" element={<Features />} />
                <Route path="/faq" element={<FAQ />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/login" element={<LoginScreen />} />
                <Route path="/signup" element={<SignupScreen />} />
                <Route path="/activate" element={<ActivateAccount />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />
                <Route path="/reset-password" element={<ResetPassword />} />

                {/* Authenticated routes */}
                <Route path="/dashboard" element={<AuthGate><Dashboard /></AuthGate>} />
                <Route path="/chat" element={<AuthGate><ChatScreen /></AuthGate>} />
                <Route path="/lawyers" element={<AuthGate><RoleGate allowedRoles={['user']}><Lawyers /></RoleGate></AuthGate>} />
                <Route path="/connections" element={<AuthGate><Connections /></AuthGate>} />
                <Route path="/admin" element={<AuthGate><RoleGate allowedRoles={['admin']}><AdminDashboard /></RoleGate></AuthGate>} />

                {/* 404 fallback - redirect to home */}
                <Route path="*" element={<Landing />} />
              </Routes>
            </div>
          </Router>
        </PresenceProvider>
      </LanguageProvider>
    </AuthProvider>
  );
}

export default App;
