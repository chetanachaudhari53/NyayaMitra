import React from "react";
import { Link } from "react-router-dom";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";

export default function Features() {
  const { language } = useLanguage();

  const getContent = (en, hi, mr) => {
    if (language === "hi") return hi;
    if (language === "mr") return mr;
    return en;
  };

  const features = [
    {
      number: 1,
      titleEn: "Trilingual Chatbot",
      titleHi: "तीन भाषाओं में चैट",
      titleMr: "त्रिभाषिक चॅटबॉट",
      descriptionEn:
        "Get instant legal assistance in English, Hindi, and Marathi. Our AI understands your language and responds with contextual legal guidance.",
      descriptionHi:
        "English, हिंदी, और मराठी में तुरंत कानूनी सहायता प्राप्त करें। AI आपकी भाषा में समझता है और जवाब देता है।",
      descriptionMr:
        "English, हिंदी, आणि मराठी मध्ये तात्काळ कायदेशीर सहाय्य मिळवा। AI तुमच्या भाषेत समजून प्रतिसाद देतो।",
      points: [
        "Real-time language switching",
        "Native language support",
        "Context-aware responses",
      ],
    },
    {
      number: 2,
      titleEn: "Smart Document Analysis",
      titleHi: "दस्तावेज़ विश्लेषण",
      titleMr: "स्मार्ट दस्तऐवज विश्लेषण",
      descriptionEn:
        "Upload legal documents in any format. Get instant summaries, key points extraction, and risk factor analysis powered by AI.",
      descriptionHi:
        "अपने कानूनी दस्तावेजों को अपलोड करें। AI तुरंत सारांश, मुख्य बिंदु और जोखिम कारक निकालता है।",
      descriptionMr:
        "कायदेशीर कागदपत्रे अपलोड करा. AI तात्काळ सारांश, मुख्य मुद्दे आणि जोखीम घटक काढून देतो.",
      points: ["OCR on images", "PDF extraction", "Instant summaries"],
    },
    {
      number: 3,
      titleEn: "Connect with Verified Lawyers",
      titleHi: "वकीलों से सीधा जुड़ाव",
      titleMr: "सत्यापित वकिलांसह सংपर्क",
      descriptionEn:
        "Access a network of 500+ verified lawyers. Connect directly through chat, video call, or schedule consultations.",
      descriptionHi:
        "500+ सत्यापित वकीलों के नेटवर्क से सीधे जुड़ें। चैट, कॉल, या बुकिंग के माध्यम से सलाह लें।",
      descriptionMr:
        "500+ सत्यापित वकिलांच्या नेटवर्कशी थेट संपर्क करा. चॅट, कॉल किंवा बुकिंगद्वारे सल्ला मिळवा.",
      points: [
        "Expert verification",
        "Location-based filtering",
        "Real-time availability",
      ],
    },
    {
      number: 4,
      titleEn: "Indian Legal Knowledge Base",
      titleHi: "भारतीय कानूनी आधार",
      titleMr: "भारतीय कायदेशीर ज्ञान आधार",
      descriptionEn:
        "Comprehensive coverage of Indian Constitution, IPC, CPC, and 50+ laws. Get simplified explanations with real case examples.",
      descriptionHi:
        "भारतीय संविधान, दंड संहिता, नागरिक संहिता और 50+ कानूनों के सरल समझाएं गए अर्थ।",
      descriptionMr:
        "भारतीय संविधान, दंड संहिता, नागरिक संहिता आणि 50+ कायद्यांचा संपूर्ण कव्हरेज.",
      points: [
        "Simplified explanations",
        "Real case examples",
        "Latest updates",
      ],
    },
    {
      number: 5,
      titleEn: "Voice Command Support",
      titleHi: "वॉयस कमांड सहायता",
      titleMr: "व्हॉयस कमांड समर्थन",
      descriptionEn:
        "Ask legal questions using voice commands in your preferred language. AI responds with voice output for accessibility.",
      descriptionHi:
        "अपनी भाषा में वॉयस कमांड का उपयोग करके कानूनी सवाल पूछें। AI वॉयस आउटपुट के साथ जवाब देता है।",
      descriptionMr:
        "तुमच्या पसंदीच्या भाषेत व्हॉयस कमांडचा वापर करून कायदेशीर प्रश्न विचारा. AI व्हॉयस आउटपुटसह प्रतिसाद देतो.",
      points: ["24/7 availability", "No waiting period", "Instant responses"],
    },
    {
      number: 6,
      titleEn: "Educational Resources",
      titleHi: "शैक्षणिक संसाधन",
      titleMr: "शैक्षणिक संसाधने",
      descriptionEn:
        "Learn about legal processes, rights, and responsibilities through interactive guides and case studies.",
      descriptionHi:
        "कानूनी प्रक्रियाएं, अधिकार, और दायित्व समझें। सरल, सुलझे हुए उदाहरणों के साथ।",
      descriptionMr:
        "कायदेशीर प्रक्रिया, अधिकार आणि जबाबदारीबद्दल जाणून घ्या. सोपे, व्यवस्थित उदाहरणांसह.",
      points: ["Video tutorials", "Interactive guides", "Case studies"],
    },
  ];

  const whyChoose = [
    {
      titleEn: "Expert in Indian Laws",
      titleHi: "भारतीय कानूनों के लिए विशेषज्ञ",
      titleMr: "भारतीय कायद्यांमध्ये तज्ञ",
      descEn: "Deep expertise in Indian Constitution, IPC, CPC, and all major laws",
      descHi: "भारतीय संविधान, दंड संहिता, और सभी प्रमुख कानूनों में गहन ज्ञान",
      descMr: "भारतीय संविधान, दंड संहिता आणि सर्व मुख्य कायद्यांमध्ये गहन ज्ञान",
    },
    {
      titleEn: "Culturally Relevant",
      titleHi: "सांस्कृतिक रूप से प्रासंगिक",
      titleMr: "सांस्कृतिकदृष्ट्या प्रासंगिक",
      descEn: "Understands Indian culture, tradition, and social context",
      descHi: "भारतीय संस्कृति, परंपरा, और सामाजिक संदर्भ को समझता है",
      descMr: "भारतीय संस्कृती, परंपरा आणि सामाजिक संदर्भ समजून घेतो",
    },
    {
      titleEn: "Affordable & Accessible",
      titleHi: "सर्वसुलभ और सस्ता",
      titleMr: "सुलभ आणि सस्ता",
      descEn: "High-quality legal assistance at a fraction of traditional costs",
      descHi: "कम लागत में सर्वोच्च गुणवत्ता की कानूनी सहायता",
      descMr: "पारंपरिक खर्चाच्या अंशांश खर्चात उच्च गुणवत्तेची कायदेशीर सहाय्य",
    },
    {
      titleEn: "Privacy Guaranteed",
      titleHi: "गोपनीयता सुनिश्चित",
      titleMr: "गोपनीयता सुनिश्चित",
      descEn: "Your personal information is fully protected and confidential",
      descHi: "आपकी व्यक्तिगत जानकारी पूरी तरह सुरक्षित और गोपनीय",
      descMr: "तुमची व्यक्तिगत माहिती पूर्णपणे सुरक्षित आणि गोपनीय",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <div className="min-h-screen gradient-indian text-white">
      {/* Header */}
      <div className="pt-32 pb-16 px-6 bg-black/30">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-6xl mx-auto text-center"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            {getContent("Our Powerful Features", "हमारी शक्तिशाली विशेषताएं", "आमची शक्तिशाली वैशिष्ट्ये")}
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            {getContent(
              "Everything you need to solve legal problems, all in one place",
              "कानूनी समस्याओं को सुलझाने के लिए सब कुछ आपकी उँगलियों पर",
              "कायदेशीर समस्या सोडवण्यासाठी आवश्यक सर्वकाही एका जागी"
            )}
          </p>
        </motion.div>
      </div>

      {/* Features Grid */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ y: -8 }}
                className="group gradient-card p-8 rounded-2xl border border-accent-light hover:border-accent transition-all duration-300"
              >
                <div className="w-12 h-12 mb-4 bg-gradient-saffron rounded-full flex items-center justify-center text-2xl font-bold text-black group-hover:scale-110 transition-transform duration-300">
                  {feature.number}
                </div>
                <h3 className="text-2xl font-bold mb-2 text-gradient-saffron">
                  {getContent(feature.titleEn, feature.titleHi, feature.titleMr)}
                </h3>
                <p className="text-gray-300 mb-6 leading-relaxed">
                  {getContent(
                    feature.descriptionEn,
                    feature.descriptionHi,
                    feature.descriptionMr
                  )}
                </p>
                <div className="border-t border-accent-light pt-4">
                  <ul className="space-y-2">
                    {feature.points.map((point, i) => (
                      <li
                        key={i}
                        className="text-sm text-gray-400 flex items-center gap-2"
                      >
                        <span className="w-2 h-2 bg-orange-400 rounded-full"></span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-6 bg-black/30">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">
              {getContent("Why Choose NyayaMitra?", "NyayaMitra को क्यों चुनें?", "NyayaMitra का चयन का कारण?")}
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {whyChoose.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="gradient-card p-8 rounded-xl border border-accent-light"
              >
                <h3 className="text-xl font-bold mb-3 text-orange-400 flex items-center gap-2">
                  <span className="w-8 h-8 bg-orange-400/20 rounded-full flex items-center justify-center text-sm font-bold text-orange-400">
                    ✓
                  </span>
                  {getContent(item.titleEn, item.titleHi, item.titleMr)}
                </h3>
                <p className="text-gray-300">
                  {getContent(item.descEn, item.descHi, item.descMr)}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto gradient-saffron rounded-2xl p-12 text-center text-black"
        >
          <h2 className="text-4xl font-bold mb-4">
            {getContent("Get Started Today", "आज ही शुरू करें", "आज सुरू करा")}
          </h2>
          <p className="text-lg mb-8 opacity-90">
            {getContent(
              "Experience the best legal assistance platform",
              "सर्वश्रेष्ठ कानूनी सहायता का अनुभव लें",
              "सर्वोत्तम कायदेशीर सहाय्य प्लॅटफॉर्मचा अनुभव घ्या"
            )}
          </p>
          <Link
            to="/signup"
            className="btn-primary bg-black text-white hover:bg-gray-900"
          >
            {getContent("Sign Up Now", "अभी साइन अप करें", "आता साइन अप करा")}
          </Link>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-accent-light py-12 px-6 bg-black/50 mt-20">
        <div className="max-w-6xl mx-auto text-center text-gray-500">
          <p>
            &copy; {new Date().getFullYear()} NyayaMitra -{" "}
            {getContent(
              "Your Trusted Legal Partner",
              "आपका विश्वसनीय कानूनी साथी",
              "तुमचा विश्वसनीय कायदेशीर साथी"
            )}
          </p>
        </div>
      </footer>
    </div>
  );
}
