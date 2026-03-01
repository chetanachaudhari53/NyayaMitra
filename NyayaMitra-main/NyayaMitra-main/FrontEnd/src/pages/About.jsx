import React from "react";
import { motion } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";
import { Link } from "react-router-dom";

export default function About() {
  const { getContent } = useLanguage();

  return (
    <div className="min-h-screen bg-black pt-32 pb-20 px-6 text-white">
      <div className="container mx-auto max-w-4xl text-center">
        <motion.h1 initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-6xl font-black mb-8 tracking-tighter">
          Justice for <span className="text-gradient-saffron">Every Citizen.</span>
        </motion.h1>
        <p className="text-gray-400 text-xl leading-relaxed mb-16 font-medium">
          {getContent(
            "NyayaMitra is an AI-driven initiative dedicated to simplifying Indian law for everyone.",
            "न्यायमित्र एक एआई-संचालित पहल है जो सभी के लिए भारतीय कानून को सरल बनाने के लिए समर्पित है।",
            "न्यायमित्र हा एक एआय-आधारित उपक्रम आहे जो सर्वांसाठी भारतीय कायदा सोपा करण्यासाठी समर्पित आहे।"
          )}
        </p>
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          <div className="p-8 bg-gray-900 border border-gray-800 rounded-[32px] text-left">
            <h3 className="text-xl font-black text-orange-400 mb-4">Integrity</h3>
            <p className="text-gray-400 text-sm">Verified statutes and professional legal data.</p>
          </div>
          <div className="p-8 bg-gray-900 border border-gray-800 rounded-[32px] text-left">
            <h3 className="text-xl font-black text-orange-400 mb-4">Inclusivity</h3>
            <p className="text-gray-400 text-sm">Multi-language support for diverse demographics.</p>
          </div>
        </div>
        <Link to="/contact" className="px-12 py-4 bg-white text-black font-black rounded-xl hover:scale-105 transition">GET IN TOUCH</Link>
      </div>
    </div>
  );
}
