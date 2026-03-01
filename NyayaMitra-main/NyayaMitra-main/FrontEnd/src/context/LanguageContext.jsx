import React, { createContext, useContext, useState, useEffect } from "react";
import api from "../utils/api";

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("language") || "en";
    }
    return "en";
  });

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("language", language);
    }
  }, [language]);

  // Persist language to backend for authenticated users
  useEffect(() => {
    const persistLanguage = async () => {
      try {
        if (typeof window === "undefined") return;
        // Attempt to persist language server-side; backend uses cookie-based auth
        await api.patch('/users/me', { language });
      } catch (err) {
        // ignore persistence errors; UI still updates locally
        if (import.meta.env.DEV) console.warn('Could not persist language:', err?.message || err);
      }
    };
    persistLanguage();
  }, [language]);

  const translations = {
    en: {
      login: "Login",
      loginAsUser: "Login as User",
      loginAsLawyer: "Login as Lawyer",
      signup: "Get Started",
      signupAsUser: "Join as User",
      signupAsLawyer: "Join as Lawyer",
      logout: "Logout",
      features: "Features",
      lawyers: "Lawyers",
      connections: "Connections",
      chat: "Chat",
      laws: "Laws",
      about: "About",
      faq: "FAQ",
      contact: "Contact",
      language: "Language",
      english: "English",
      hindi: "Hindi",
      marathi: "Marathi",
    },
    hi: {
      login: "लॉगिन",
      loginAsUser: "उपयोगकर्ता लॉगिन",
      loginAsLawyer: "वकील लॉगिन",
      signup: "शुरू करें",
      signupAsUser: "उपयोगकर्ता के रूप में जुड़ें",
      signupAsLawyer: "वकील के रूप में जुड़ें",
      logout: "लॉगआउट",
      features: "विशेषताएं",
      lawyers: "वकील",
      connections: "कनेक्शन",
      chat: "चैट",
      laws: "कानून",
      about: "परिचय",
      faq: "FAQ",
      contact: "संपर्क",
      language: "भाषा",
      english: "English",
      hindi: "हिंदी",
      marathi: "मराठी",
    },
    mr: {
      login: "लॉगिन",
      loginAsUser: "वापरकर्ता लॉगिन",
      loginAsLawyer: "वकील लॉगिन",
      signup: "सुरू करा",
      signupAsUser: "वापरकर्ता म्हणून सामील व्हा",
      signupAsLawyer: "वकील म्हणून सामील व्हा",
      logout: "लॉगआउट",
      features: "वैशिष्ट्ये",
      lawyers: "वकील",
      connections: "कनेक्शन",
      chat: "चॅट",
      laws: "कायदे",
      about: "बद्दल",
      faq: "FAQ",
      contact: "संपर्क",
      language: "भाषा",
      english: "English",
      hindi: "हिंदी",
      marathi: "मराठी",
    },
  };

  const t = (key) => translations[language]?.[key] || key;

  // utility for components that want to supply custom text per language
  const getContent = (en, hi, mr) => {
    if (language === 'hi') return hi || en;
    if (language === 'mr') return mr || en;
    return en;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, getContent }}>
      {children}
    </LanguageContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
};
