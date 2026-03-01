import React from "react";
import { motion } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";
import { Link } from "react-router-dom";

export default function Features() {
  const { getContent } = useLanguage();

  const featureList = [
    { title: getContent("AI Legal Chat", "एआई कानूनी चैट", "एआई कायदेशीर चॅट"), icon: "💬" },
    { title: getContent("Multi-language Support", "बहुभाषी समर्थन", "बहुभाषिक समर्थन"), icon: "🌐" },
    { title: getContent("Document Summarization", "दस्तावेज़ सारांश", "दस्तऐवज सारांश"), icon: "📄" },
    { title: getContent("Voice Navigation", "ध्वनि नेविगेशन", "व्हॉइस नेव्हिगेशन"), icon: "🎙️" }
  ];

  return (
    <div className="min-h-screen bg-black pt-32 pb-20 px-6 text-white">
      <div className="container mx-auto max-w-6xl">
        <header className="text-center mb-20">
          <h1 className="text-5xl font-black tracking-tighter mb-6">Advanced <span className="text-gradient-saffron">Capabilities</span></h1>
          <p className="text-gray-400 font-bold max-w-xl mx-auto uppercase tracking-widest text-xs">Empowering Citizens with Tech</p>
        </header>

        <div className="grid md:grid-cols-2 gap-6">
          {featureList.map((f, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="bg-gray-900 border border-gray-800 p-10 rounded-[40px] hover:border-orange-500/30 transition-all shadow-2xl">
              <div className="text-4xl mb-6">{f.icon}</div>
              <h3 className="text-2xl font-black text-white mb-4">{f.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">Integrated intelligence for rapid legal analysis and real-time guidance.</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 p-12 bg-gradient-saffron rounded-[40px] text-black text-center shadow-[0_0_50px_rgba(245,158,11,0.2)]">
          <h2 className="text-3xl font-black mb-6">Ready to initiate?</h2>
          <Link to="/signup" className="inline-block px-12 py-4 bg-black text-white font-black rounded-2xl hover:scale-105 transition">CREATE ACCOUNT</Link>
        </div>
      </div>
    </div>
  );
}
