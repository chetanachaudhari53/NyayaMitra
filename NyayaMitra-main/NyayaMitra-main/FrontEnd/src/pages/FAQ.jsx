import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";

export default function FAQ() {
  const { getContent } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    { q: getContent("Is NyayaMitra free?", "क्या यह मुफ़्त है?", "हे विनामूल्य आहे का?"), a: "Yes, AI consultation is free." },
    { q: getContent("Supported languages?", "कौन सी भाषाएं?", "कोणत्या भाषा?"), a: "English, Hindi, and Marathi." }
  ];

  return (
    <div className="min-h-screen bg-black pt-32 pb-20 px-6 text-white">
      <div className="container mx-auto max-w-3xl">
        <h1 className="text-4xl font-black text-center mb-16 tracking-tighter">Common <span className="text-gradient-saffron">Inquiries</span></h1>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden">
              <button onClick={() => setActiveIndex(activeIndex === i ? null : i)} className="w-full px-8 py-6 text-left flex justify-between font-bold">
                <span>{faq.q}</span>
                <span>{activeIndex === i ? "−" : "+"}</span>
              </button>
              <AnimatePresence>
                {activeIndex === i && (
                  <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="px-8 pb-6 text-gray-400 text-sm">
                    {faq.a}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
