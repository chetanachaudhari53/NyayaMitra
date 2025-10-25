import React from "react";
import { Link } from "react-router-dom";

export default function About() {
  const values = [
    {
      number: 1,
      title: "सुलभता",
      desc: "सभी के लिए कानूनी सहायता सुलभ बनाएं",
    },
    {
      number: 2,
      title: "विश्वस्तता",
      desc: "सत्यापित वकील और सुरक्षित डेटा",
    },
    {
      number: 3,
      title: "समावेशन",
      desc: "सभी भाषाओं और समुदायों का स्वागत",
    },
    {
      number: 4,
      title: "नवाचार",
      desc: "AI और मानव विशेषज्ञता का मिश्रण",
    },
  ];

  const team = [
    {
      name: "राजीव शर्मा",
      role: "संस्थापक & CEO",
      desc: "IIT Delhi से कानून और तकनीकी में दक्षता",
      initial: "RS",
    },
    {
      name: "प्रिया वर्मा",
      role: "कानूनी प्रमुख",
      desc: "दिल्ली उच्च न्यायालय में 15 साल का अनुभव",
      initial: "PV",
    },
    {
      name: "अमित सिंह",
      role: "CTO",
      desc: "AI और NLP में विशेषज्ञ, Google पूर्व कर्मचारी",
      initial: "AS",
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
      transition: { duration: 0.6 },
    },
  };

  return (
    <div className="min-h-screen gradient-indian text-white">
      {/* Hero */}
      <section className="pt-32 pb-16 px-6 bg-gradient-to-b from-orange-500/10 to-transparent">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            हम <span className="text-gradient-saffron">कानूनी न्याय</span> के
            लिए क्यों काम करते हैं
          </h1>
          <p className="text-xl text-gray-300 leading-relaxed">
            भारत में लाखों लोग सही कानूनी सहायता से वंचित हैं। NyayaMitra को
            अस्तित्व में लाया गया है ताकि हर किसी को सही समय पर, सही भाषा में,
            सही कानूनी सहायता मिले।
          </p>
        </motion.div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-12"
          >
            {/* Mission */}
            <motion.div
              variants={itemVariants}
              className="gradient-card p-12 rounded-2xl border border-accent-light"
            >
              <div className="w-16 h-16 mb-4 bg-gradient-saffron rounded-full flex items-center justify-center text-3xl font-bold text-black">
                ▶
              </div>
              <h2 className="text-3xl font-bold mb-4 text-gradient-saffron">
                हमारा मिशन
              </h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                हर भारतीय को AI-संचालित और विशेषज्ञ-समर्थित कानूनी सहायता प्रदान
                करना।
              </p>
              <p className="text-gray-400">
                हम एक ऐसी दुनिया बनाते हैं जहां कानूनी सहायता दूरी, भाषा या
                आर्थिक स्थिति से सीमित नहीं है।
              </p>
            </motion.div>

            {/* Vision */}
            <motion.div
              variants={itemVariants}
              className="gradient-card p-12 rounded-2xl border border-accent-light"
            >
              <div className="w-16 h-16 mb-4 bg-gradient-saffron rounded-full flex items-center justify-center text-3xl font-bold text-black">
                ★
              </div>
              <h2 className="text-3xl font-bold mb-4 text-gradient-saffron">
                हमारा दृष्टिकोण
              </h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                2025 तक 1 मिलियन भारतीयों को कानूनी सहायता प्रदान करना।
              </p>
              <p className="text-gray-400">
                हर राज्य में वकीलों का एक नेटवर्क, हर भाषा में सहायता, हर समय
                उपलब्ध।
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-6 bg-black/30">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">हमारे मूल्य</h2>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {values.map((value, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ y: -8 }}
                className="gradient-card p-6 rounded-xl border border-accent-light text-center"
              >
                <div className="w-12 h-12 mx-auto mb-4 bg-gradient-saffron rounded-full flex items-center justify-center text-2xl font-bold text-black">
                  {value.number}
                </div>
                <h3 className="text-xl font-bold mb-2 text-orange-400">
                  {value.title}
                </h3>
                <p className="text-gray-400">{value.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">हमारी यात्रा</h2>
          </motion.div>

          <div className="space-y-8">
            {[
              {
                year: "2023",
                title: "शुरुआत",
                desc: "NyayaMitra की स्थापना अंतर्गत्रदृष्टि के साथ",
              },
              {
                year: "2024",
                title: "विस्तार",
                desc: "500+ वकीलों का नेटवर्क, 10K+ उपयोगकर्ता",
              },
              {
                year: "2025",
                title: "क्षेत्रीय",
                desc: "सभी भारतीय भाषाओं में पूर्ण समर्थन",
              },
              {
                year: "2026",
                title: "वैश्विक",
                desc: "दक्षिण एशिया में विस्तार",
              },
            ].map((milestone, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={`flex gap-6 items-center ${
                  idx % 2 === 1 ? "md:flex-row-reverse" : ""
                }`}
              >
                <div className="flex-1">
                  <div className="gradient-card p-8 rounded-xl border border-accent-light">
                    <div className="text-orange-400 font-bold text-sm mb-2">
                      {milestone.year}
                    </div>
                    <h3 className="text-2xl font-bold mb-2">
                      {milestone.title}
                    </h3>
                    <p className="text-gray-400">{milestone.desc}</p>
                  </div>
                </div>
                <div className="hidden md:block w-4 h-4 bg-gradient-saffron rounded-full relative flex-shrink-0"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 px-6 bg-black/30">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">हमारी टीम</h2>
            <p className="text-gray-400">
              कानून और तकनीकी विशेषज्ञों का एक समर्पित समूह
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >
            {team.map((member, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="gradient-card p-8 rounded-xl border border-accent-light text-center"
              >
                <div className="text-6xl mb-4">{member.icon}</div>
                <h3 className="text-2xl font-bold mb-1">{member.name}</h3>
                <p className="text-orange-400 font-semibold mb-3">
                  {member.role}
                </p>
                <p className="text-gray-400 text-sm">{member.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto gradient-saffron rounded-2xl p-12 text-center text-black"
        >
          <h2 className="text-4xl font-bold mb-4">हमारे साथ जुड़ें</h2>
          <p className="text-lg mb-8 opacity-90">
            भारत में कानूनी न्याय क्रांति का हिस्सा बनें
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/signup" className="btn-primary bg-black text-white">
              उपयोगकर्ता के रूप में शुरू करें
            </Link>
            <a
              href="#"
              className="btn-secondary border-black text-black hover:bg-black/10"
            >
              वकील बनें
            </a>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-accent-light py-12 px-6 bg-black/50">
        <div className="max-w-6xl mx-auto text-center text-gray-500">
          <p>
            &copy; {new Date().getFullYear()} NyayaMitra - भारतीय कानूनी सहायता
            का भविष्य
          </p>
        </div>
      </footer>
    </div>
  );
}
