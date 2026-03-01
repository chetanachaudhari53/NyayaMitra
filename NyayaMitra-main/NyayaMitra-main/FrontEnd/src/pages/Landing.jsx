import React, { useEffect } from "react";
import { Link } from "react-router-dom";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";

export default function Landing() {
  const { getContent } = useLanguage();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const features = [
    {
      icon: "⚖️",
      title: getContent("Legal Guidance", "कानूनी मार्गदर्शन", "कायदेशीर मार्गदर्शन"),
      desc: getContent(
        "Expert AI analysis of Indian laws and procedures.",
        "भारतीय कानूनों और प्रक्रियाओं का विशेषज्ञ एआई विश्लेषण।",
        "भारतीय कायदे आणि प्रक्रियांचे तज्ञ एआय विश्लेषण."
      ),
    },
    {
      icon: "📜",
      title: getContent("Document Summary", "दस्तावेज़ सारांश", "दस्तऐवज सारांश"),
      desc: getContent(
        "Instantly summarize complex legal documents.",
        "जटिल कानूनी दस्तावेजों का तुरंत सारांश प्राप्त करें।",
        "क्लिष्ट कायदेशीर दस्तऐवजांचा त्वरित सारांश मिळवा."
      ),
    },
    {
      icon: "🤝",
      title: getContent("Lawyer Connect", "वकील से जुड़ें", "वकीलांशी संपर्क"),
      desc: getContent(
        "Connect with verified legal professionals near you.",
        "सत्यापित कानूनी पेशेवरों से जुड़ें।",
        "तुमच्या जवळच्या सत्यापित कायदेशीर तज्ञांशी संपर्क साधा."
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-[radial-gradient(circle_at_20%_30%,#1e1b4b_0%,transparent_50%),radial-gradient(circle_at_80%_70%,#431407_0%,transparent_50%)]">
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-4xl"
          >
            <motion.div variants={itemVariants} className="mb-6 inline-block">
              <span className="px-4 py-1.5 bg-orange-500/10 border border-orange-500/20 text-orange-400 text-[10px] font-black uppercase tracking-[0.2em] rounded-full">
                Next-Gen Legal Intelligence
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-6xl lg:text-8xl font-black tracking-tighter leading-[0.9] mb-8"
            >
              NAVIGATE THE <br />
              <span className="text-gradient-saffron">LAW WITH EASE.</span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-lg md:text-xl text-gray-400 mb-12 max-w-2xl leading-relaxed font-medium"
            >
              {getContent(
                "NyayaMitra empowers citizens with instant AI-driven legal insights and direct access to verified legal professionals across India.",
                "न्यायमित्र नागरिकों को त्वरित एआई-संचालित कानूनी अंतर्दृष्टि और पूरे भारत में सत्यापित कानूनी पेशेवरों तक सीधी पहुंच के साथ सशक्त बनाता है।",
                "न्यायमित्र नागरिकांना त्वरित एआय-आधारित कायदेशीर अंतर्दृष्टी आणि संपूर्ण भारतातील सत्यापित कायदेशीर तज्ञांपर्यंत थेट प्रवेशासह सक्षम करते."
              )}
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-5"
            >
              <Link
                to="/login"
                state={{ role: "user" }}
                className="px-10 py-4 bg-gradient-saffron text-black font-black rounded-2xl hover:scale-105 transition shadow-[0_0_30px_rgba(245,158,11,0.2)] text-center"
              >
                👤 {getContent("Login as User", "उपयोगकर्ता लॉगिन", "वापरकर्ता लॉगिन")}
              </Link>
              <Link
                to="/login"
                state={{ role: "lawyer" }}
                className="px-10 py-4 bg-gray-900 text-white border border-gray-800 font-black rounded-2xl hover:bg-gray-800 transition text-center"
              >
                👨‍⚖️ {getContent("Login as Lawyer", "वकील लॉगिन", "वकील लॉगिन")}
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Decorative background element */}
        <div className="absolute right-[-10%] top-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-500/5 rounded-full blur-[120px] pointer-events-none"></div>
      </section>

      {/* Features Section */}
      <section className="py-32 bg-[#050505] border-y border-white/5">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-6">
            <div className="max-w-xl">
              <h2 className="text-4xl font-black tracking-tighter mb-4">POWERFUL FEATURES</h2>
              <p className="text-gray-500 font-bold uppercase tracking-widest text-xs">Everything you need to handle legal matters</p>
            </div>
            <Link to="/features" className="text-orange-400 font-black text-sm uppercase tracking-widest hover:underline">View All Capabilities →</Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((f, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="p-10 bg-gray-900/40 border border-gray-800 rounded-[40px] hover:border-orange-500/30 transition-all shadow-2xl"
              >
                <div className="text-5xl mb-8">{f.icon}</div>
                <h3 className="text-2xl font-black mb-4">{f.title}</h3>
                <p className="text-gray-500 leading-relaxed font-medium text-sm">
                  {f.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-10">READY TO BEGIN?</h2>
          <Link
            to="/signup"
            className="inline-block px-12 py-5 bg-white text-black font-black rounded-2xl hover:scale-105 transition shadow-2xl text-xl"
          >
            CREATE FREE ACCOUNT
          </Link>
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-saffron opacity-[0.03] blur-[150px] pointer-events-none"></div>
      </section>

      {/* Footer */}
      <footer className="py-16 bg-black border-t border-white/5">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-10">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-saffron rounded-lg flex items-center justify-center text-black font-black text-sm">N</div>
              <span className="text-xl font-black tracking-tighter">NyayaMitra AI</span>
            </div>
            <p className="text-gray-600 text-xs font-bold uppercase tracking-widest">
              © 2026 {getContent("Your Trusted Legal Partner", "आपका विश्वसनीय कानूनी साथी", "तुमचा विश्वसनीय कायदेशीर साथी")}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
