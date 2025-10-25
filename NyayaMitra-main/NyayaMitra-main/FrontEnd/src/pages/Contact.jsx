import React, { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    try {
      // Simulate sending email
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setStatus("आपका संदेश भेज दिया गया। जल्दी ही हम आपसे संपर्क करेंगे!");
      setFormData({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setStatus(""), 5000);
    } catch {
      setStatus("कुछ गलत हुआ। कृपया बाद में कोशिश करें।");
    } finally {
      setLoading(false);
    }
  };

  const contactMethods = [
    {
      icon: "1",
      title: "ईमेल",
      value: "help@nyayamitra.com",
      desc: "24 घंटे में जवाब",
    },
    {
      icon: "2",
      title: "लाइव चैट",
      value: "Chat बटन दबाएं",
      desc: "तुरंत सहायता",
    },
    {
      icon: "3",
      title: "फोन",
      value: "+91 9876543210",
      desc: "सोमवार-शुक्रवार 9AM-6PM",
    },
    {
      icon: "4",
      title: "पता",
      value: "नई दिल्ली, भारत",
      desc: "राष्ट्रीय कार्यालय",
    },
  ];

  return (
    <div className="min-h-screen gradient-indian text-white">
      {/* Header */}
      <div className="pt-32 pb-16 px-6 bg-gradient-to-b from-orange-500/10 to-transparent">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            हमसे संपर्क करें
          </h1>
          <p className="text-xl text-gray-300">
            किसी भी सवाल के लिए हमें बेझिझक संपर्क करें
          </p>
        </motion.div>
      </div>

      {/* Contact Methods */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
          >
            {contactMethods.map((method, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="gradient-card p-6 rounded-xl border border-accent-light text-center"
              >
                <div className="w-16 h-16 bg-gradient-saffron rounded-full flex items-center justify-center text-3xl font-bold text-black mb-4 mx-auto">
                  {method.icon}
                </div>
                <h3 className="text-lg font-bold mb-2 text-orange-400">
                  {method.title}
                </h3>
                <p className="font-semibold mb-1">{method.value}</p>
                <p className="text-sm text-gray-400">{method.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="gradient-card p-8 rounded-2xl border border-accent-light"
          >
            <h2 className="text-3xl font-bold mb-6">अपना संदेश भेजें</h2>

            {status && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`mb-4 p-4 rounded-lg text-sm font-semibold ${
                  status.includes("भेज दिया")
                    ? "bg-green-500/20 text-green-300 border border-green-500/30"
                    : "bg-red-500/20 text-red-300 border border-red-500/30"
                }`}
              >
                {status}
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name */}
              <div>
                <label className="block mb-2 text-sm font-semibold text-gray-300">
                  आपका नाम
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full p-3 rounded-lg bg-gray-900/50 border border-accent-light focus:border-accent outline-none focus:ring-2 focus:ring-orange-400/20 transition"
                  placeholder="आपका नाम दर्ज करें"
                  required
                />
              </div>

              {/* Email */}
              <div>
                <label className="block mb-2 text-sm font-semibold text-gray-300">
                  ईमेल पता
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full p-3 rounded-lg bg-gray-900/50 border border-accent-light focus:border-accent outline-none focus:ring-2 focus:ring-orange-400/20 transition"
                  placeholder="your@email.com"
                  required
                />
              </div>

              {/* Subject */}
              <div>
                <label className="block mb-2 text-sm font-semibold text-gray-300">
                  विषय
                </label>
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full p-3 rounded-lg bg-gray-900/50 border border-accent-light focus:border-accent outline-none focus:ring-2 focus:ring-orange-400/20 transition"
                  required
                >
                  <option value="">कृपया एक विषय चुनें</option>
                  <option value="bug">बग रिपोर्ट</option>
                  <option value="feature">फीचर रिक्वेस्ट</option>
                  <option value="feedback">प्रतिक्रिया</option>
                  <option value="support">सहायता</option>
                  <option value="partner">पार्टनरशिप</option>
                  <option value="other">अन्य</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label className="block mb-2 text-sm font-semibold text-gray-300">
                  संदेश
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="5"
                  className="w-full p-3 rounded-lg bg-gray-900/50 border border-accent-light focus:border-accent outline-none focus:ring-2 focus:ring-orange-400/20 transition resize-none"
                  placeholder="अपना संदेश यहाँ लिखें..."
                  required
                ></textarea>
              </div>

              {/* Submit Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={loading}
                className="btn-primary w-full font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                    भेज रहे हैं...
                  </span>
                ) : (
                  "संदेश भेजें"
                )}
              </motion.button>
            </form>
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-8"
          >
            {/* Response Time */}
            <div className="gradient-card p-8 rounded-xl border border-accent-light">
              <div className="w-16 h-16 bg-gradient-saffron rounded-full flex items-center justify-center text-2xl font-bold text-black mb-4">
                ⏰
              </div>
              <h3 className="text-2xl font-bold mb-2">तेज प्रतिक्रिया समय</h3>
              <p className="text-gray-400">
                हम आमतौर पर 24 घंटे में जवाब देते हैं। जरूरी मामलों के लिए लाइव
                चैट का उपयोग करें।
              </p>
            </div>

            {/* Hours */}
            <div className="gradient-card p-8 rounded-xl border border-accent-light">
              <div className="w-16 h-16 bg-gradient-saffron rounded-full flex items-center justify-center text-2xl font-bold text-black mb-4">
                🕐
              </div>
              <h3 className="text-2xl font-bold mb-4">कार्य घंटे</h3>
              <ul className="space-y-2 text-gray-300">
                <li>• सोमवार - शुक्रवार: 9:00 AM - 6:00 PM</li>
                <li>• शनिवार: 10:00 AM - 4:00 PM</li>
                <li>• रविवार: बंद</li>
              </ul>
            </div>

            {/* FAQ Link */}
            <div className="gradient-card p-8 rounded-xl border border-accent-light">
              <div className="w-16 h-16 bg-gradient-saffron rounded-full flex items-center justify-center text-2xl font-bold text-black mb-4">
                ?
              </div>
              <h3 className="text-2xl font-bold mb-2">
                अक्सर पूछे जाने वाले प्रश्न
              </h3>
              <p className="text-gray-400 mb-4">
                अधिकांश प्रश्नों के उत्तर हमारे FAQ पृष्ठ पर मिल सकते हैं।
              </p>
              <a
                href="/faq"
                className="text-orange-400 font-semibold hover:text-orange-300"
              >
                FAQ देखें →
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-accent-light py-12 px-6 bg-black/50 mt-20">
        <div className="max-w-6xl mx-auto text-center text-gray-500">
          <p>&copy; {new Date().getFullYear()} NyayaMitra - आपका कानूनी साथी</p>
        </div>
      </footer>
    </div>
  );
}
