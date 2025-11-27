import React, { useEffect } from "react";
import { Link } from "react-router-dom";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";

export default function Landing() {
  const { language } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      // Track scroll state (used for potential animations)
      window.scrollY > 50;
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const getContent = (en, hi, mr) => {
    if (language === "hi") return hi;
    if (language === "mr") return mr;
    return en;
  };

  const features = [
    {
      titleEn: "Chat in 3 Languages",
      titleHi: "3 भाषाओं में चैट करें",
      titleMr: "३ भाषांमध्ये चॅट करा",
      descriptionEn: "English, Hindi, Marathi support—switch anytime",
      descriptionHi: "English, हिंदी, मराठी समर्थन—कभी भी स्विच करें",
      descriptionMr: "English, हिंदी, मराठी समर्थन—कधीही स्विच करा",
    },
    {
      titleEn: "Upload & Analyze",
      titleHi: "अपलोड और विश्लेषण करें",
      titleMr: "अपलोड आणि विश्लेषण करा",
      descriptionEn: "Images, PDFs, DOCX—instant AI summaries",
      descriptionHi: "छवियां, PDFs, DOCX—तात्कालिक AI सारांश",
      descriptionMr: "चित्रे, PDFs, DOCX—तात्काळ AI सारांश",
    },
    {
      titleEn: "Connect with Lawyers",
      titleHi: "वकीलों से जुड़ें",
      titleMr: "वकिलांशी संपर्क करा",
      descriptionEn: "Verified experts in every legal field",
      descriptionHi: "हर कानूनी क्षेत्र में सत्यापित विशेषज्ञ",
      descriptionMr: "प्रत्येक कायदेशीर क्षेत्रात सत्यापित तज्ञ",
    },
  ];





  const steps = [
    {
      stepEn: "Sign Up",
      stepHi: "साइन अप करें",
      stepMr: "साइन अप करा",
    },
    {
      stepEn: "Describe Your Issue",
      stepHi: "अपनी समस्या बताएं",
      stepMr: "तुमची समस्या वर्णन करा",
    },
    {
      stepEn: "Get Instant Help",
      stepHi: "तात्कालिक सहायता प्राप्त करें",
      stepMr: "तात्काळ सहाय्य मिळवा",
    },
    {
      stepEn: "Resolve Your Issue",
      stepHi: "अपनी समस्या का समाधान करें",
      stepMr: "तुमची समस्या सोडवा",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950 text-white overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen pt-32 pb-20 px-6 flex items-center">
        <div className="max-w-7xl mx-auto w-full">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-center max-w-4xl mx-auto"
          >
            <motion.div variants={itemVariants} className="mb-6">
              <span className="inline-block px-4 py-2 bg-orange-500/10 border border-orange-500/30 rounded-full text-orange-400 font-semibold text-sm">
                ⚖️ {getContent("Revolutionary Indian Legal Assistance", "क्रांतिकारी भारतीय कानूनी सहायता", "क्रांतिकारी भारतीय कायदेशीर सहाय्य")}
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-5xl md:text-7xl font-bold mb-6 leading-tight bg-gradient-to-r from-orange-300 to-orange-500 bg-clip-text text-transparent"
            >
              {getContent(
                "Your Smart Legal Advisor Now Available",
                "आपका स्मार्ट कानूनी सलाहकार अब उपलब्ध है",
                "तुमचा स्मार्ट कायदेशीर सल्लागार आता उपलब्ध आहे"
              )}
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-lg md:text-xl text-gray-300 mb-8 leading-relaxed max-w-2xl mx-auto"
            >
              {getContent(
                "Get instant legal help available in 3 languages, 24/7. Upload documents, connect with verified lawyers, or get instant answers from AI.",
                "तात्कालिक कानूनी सहायता प्राप्त करें 3 भाषाओं में उपलब्ध, 24/7। दस्तावेज़ अपलोड करें, सत्यापित वकीलों से जुड़ें, या AI से तुरंत उत्तर प्राप्त करें।",
                "तात्काळ कायदेशीर सहाय्य मिळवा ३ भाषांमध्ये उपलब्ध, 24/7. कागदपत्रे अपलोड करा, सत्यापित वकिलांशी संपर्क करा, किंवा AI कडून तात्काळ उत्तरे मिळवा."
              )}
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative group"
              >
                <div className="absolute -inset-1 bg-gradient-to-r from-orange-400 to-orange-600 rounded-lg blur-lg opacity-75 group-hover:opacity-100 transition duration-300"></div>
                <Link
                  to="/signup"
                  className="relative px-8 py-4 bg-gradient-saffron hover:bg-orange-600 text-black font-bold rounded-lg transition shadow-2xl hover:shadow-orange-500/50 text-lg flex items-center justify-center"
                >
                  {getContent("Get Started Now", "अभी शुरू करें", "आता सुरू करा")} →
                </Link>
              </motion.div>
              <Link 
                to="/features" 
                className="px-8 py-4 bg-gray-800 hover:bg-gray-700 text-white font-bold rounded-lg transition border border-gray-600 text-lg"
              >
                {getContent("View Features", "विशेषताएं देखें", "वैशिष्ट्ये पहा")} →
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 bg-black/30">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              {getContent(
                "Our Powerful Services",
                "हमारी शक्तिशाली सेवाएं",
                "आमची शक्तिशाली सेवाएं"
              )}
            </h2>
            <p className="text-gray-400 text-lg">
              {getContent(
                "Everything you need in one place",
                "सब कुछ एक जगह है",
                "सर्वकाही एका जागी"
              )}
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ y: -8 }}
                className="group bg-gradient-to-br from-gray-900 to-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-orange-500/50 transition-all duration-300 cursor-pointer"
              >
                <Link
                  to={idx === 0 ? "/chat" : idx === 2 ? "/lawyers" : "/chat"}
                  className="block h-full"
                >
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-orange-400 transition">
                    {getContent(feature.titleEn, feature.titleHi, feature.titleMr)}
                  </h3>
                  <p className="text-gray-400 group-hover:text-gray-200 transition mb-4">
                    {getContent(feature.descriptionEn, feature.descriptionHi, feature.descriptionMr)}
                  </p>
                  <div className="pt-4 border-t border-gray-700 text-orange-400 font-semibold group-hover:translate-x-2 transition">
                    {getContent("Learn More", "अधिक जानें", "अधिक जाणून घ्या")} →
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              {getContent(
                "How NyayaMitra Works",
                "NyayaMitra कैसे काम करता है",
                "NyayaMitra कसे काम करते"
              )}
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {steps.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="relative"
              >
                <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-8 rounded-xl text-center border border-gray-700 hover:border-orange-500/50 transition">
                  <div className="w-14 h-14 mx-auto mb-4 bg-gradient-saffron rounded-full flex items-center justify-center text-2xl font-bold text-black">
                    {idx + 1}
                  </div>
                  <h3 className="font-semibold text-lg">
                    {getContent(item.stepEn, item.stepHi, item.stepMr)}
                  </h3>
                </div>
                {idx < 3 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 transform -translate-y-1/2 text-3xl text-orange-500">
                    →
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>



      {/* CTA Section */}
      <section className="py-20 px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto bg-gradient-saffron rounded-3xl p-12 text-center text-black shadow-2xl"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            {getContent(
              "Need Legal Help?",
              "कानूनी सहायता की आवश्यकता है?",
              "कायदेशीर सहाय्याची आवश्यकता आहे?"
            )}
          </h2>
          <p className="text-lg mb-8 opacity-90">
            {getContent(
              "Get started today. No hidden charges. First consultation is completely free.",
              "आज ही शुरू करें। कोई छिपे हुए शुल्क नहीं। पहली परामर्श पूरी तरह मुफ्त है।",
              "आज सुरू करा. कोणतेही लपलेले शुल्क नाहीत. पहिला सल्ला पूर्णपणे विनामूल्य आहे."
            )}
          </p>
          <Link
            to="/signup"
            className="inline-block px-8 py-4 bg-black/20 hover:bg-black/30 rounded-lg font-bold text-lg transition"
          >
            {getContent("Join Now", "अभी जुड़ें", "आता सामील व्हा")} →
          </Link>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-700 py-16 px-6 bg-black/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold mb-4 text-orange-400">
                {getContent("Product", "उत्पाद", "उत्पाद")}
              </h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>
                  <Link to="/chat" className="hover:text-orange-400 transition">
                    {getContent("AI Chat", "AI चैट", "AI चॅट")}
                  </Link>
                </li>
                <li>
                  <Link to="/lawyers" className="hover:text-orange-400 transition">
                    {getContent("Lawyers", "वकील", "वकील")}
                  </Link>
                </li>
                <li>
                  <Link to="/laws" className="hover:text-orange-400 transition">
                    {getContent("Laws", "कानून", "कायदे")}
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4 text-orange-400">
                {getContent("Company", "कंपनी", "कंपनी")}
              </h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>
                  <Link to="/about" className="hover:text-orange-400 transition">
                    {getContent("About", "परिचय", "बद्दल")}
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-orange-400 transition">
                    {getContent("Contact", "संपर्क", "संपर्क")}
                  </Link>
                </li>
                <li>
                  <Link to="/faq" className="hover:text-orange-400 transition">
                    FAQ
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4 text-orange-400">
                {getContent("Legal", "कानूनी", "कायदेशीर")}
              </h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>
                  <a href="#" className="hover:text-orange-400 transition">
                    {getContent("Privacy Policy", "गोपनीयता नीति", "गोपनीयता धोरण")}
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-orange-400 transition">
                    {getContent("Terms of Service", "सेवा की शर्तें", "सेवा अटी")}
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4 text-orange-400">
                {getContent("Connect", "जुड़ें", "संपर्क")}
              </h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>Email: hello@nyayamitra.com</li>
                <li>Phone: +91 1234567890</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 text-center text-gray-500">
            <p>
              &copy; {new Date().getFullYear()} NyayaMitra -{" "}
              {getContent(
                "Your trusted legal partner",
                "आपका विश्वसनीय कानूनी साथी",
                "तुमचा विश्वसनीय कायदेशीर साथी"
              )}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
