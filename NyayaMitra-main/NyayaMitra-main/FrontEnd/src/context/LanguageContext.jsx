import React, { createContext, useContext, useState, useEffect } from "react";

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

  const translations = {
    en: {
      login: "Login",
      signup: "Get Started",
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
      signup: "शुरू करें",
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
      signup: "सुरू करा",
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

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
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
