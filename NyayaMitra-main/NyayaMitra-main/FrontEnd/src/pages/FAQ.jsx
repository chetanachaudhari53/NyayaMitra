import React, { useState } from "react";
import { Link } from "react-router-dom";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      category: "शुरुआत करना",
      categoryNum: "1",
      items: [
        {
          q: "NyayaMitra क्या है?",
          a: "NyayaMitra एक AI-संचालित कानूनी सहायता मंच है जो भारतीय उपयोगकर्ताओं को तुरंत कानूनी सलाह प्रदान करता है। आप AI से बात कर सकते हैं, वकीलों से जुड़ सकते हैं, या अपने दस्तावेजों का विश्लेषण करवा सकते हैं।",
        },
        {
          q: "क्या यह बिल्कुल मुफ्त है?",
          a: "हां! NyayaMitra पूरी तरह से मुफ्त है। प्रतिदिन 5 AI संदेश मुफ्त हैं। प्रीमियम सदस्यता केवल अतिरिक्त सुविधाओं के लिए है।",
        },
        {
          q: "मुझे साइन अप कैसे करें?",
          a: "शीर्ष दाईं ओर 'शुरू करें' बटन पर क्लिक करें। अपनी जानकारी भरें और आप तुरंत शुरू कर सकते हैं।",
        },
        {
          q: "क्या NyayaMitra पूरे भारत में काम करता है?",
          a: "हां! NyayaMitra पूरे भारत में काम करता है। हम सभी भारतीय राज्यों और केंद्र शासित प्रदेशों में सेवा प्रदान करते हैं।",
        },
      ],
    },
    {
      category: "प्रोजेक्ट की विशेषताएं",
      categoryNum: "2",
      items: [
        {
          q: "NyayaMitra की मुख्य विशेषताएं क्या हैं?",
          a: "हमारी मुख्य विशेषताएं हैं:\n• 3 भाषाओं में AI चैट सहायता (अंग्रेजी, हिंदी, मराठी)\n• सत्यापित वकीलों की नेटवर्क से जुड़ना\n• दस्तावेज़ विश्लेषण और OCR सुविधा\n• रीयल-टाइम वकील संपर्क\n• कानूनी डेटाबेस अनुसंधान",
        },
        {
          q: "क्या मुझे अलग-अलग कानूनी क्षेत्रों के लिए वकील मिलेंगे?",
          a: "हां! हमारे पास परिवार कानून, संपत्ति कानून, कर, आपराधिक कानून, श्रम कानून, साइबर कानून और अन्य क्षेत्रों में विशेषज्ञ वकील हैं।",
        },
        {
          q: "NyayaMitra किस तकनीक का उपयोग करता है?",
          a: "NyayaMitra आधुनिक AI/ML तकनीक का उपयोग करता है जिसमें Google Generative AI, OCR (Tesseract), PDF/DOCX पार्सिंग, और रीयल-टाइम WebSocket संचार शामिल है।",
        },
      ],
    },
    {
      category: "AI सहायता का उपयोग करना",
      categoryNum: "3",
      items: [
        {
          q: "AI कितना सटीक है?",
          a: "हमारा AI सबसे अपडेटेड भारतीय कानूनों के साथ प्रशिक्षित है। हालांकि, यह कानूनी सलाह का विकल्प नहीं है। महत्वपूर्ण मामलों के लिए हमेशा एक वकील से परामर्श लें।",
        },
        {
          q: "क्या मेरी गोपनीयता सुरक्षित है?",
          a: "बिल्कुल। आपकी सभी बातचीत एन्क्रिप्ट की गई है और हम कभी भी आपकी जानकारी तीसरे पक्ष के साथ साझा नहीं करते।",
        },
        {
          q: "मुझे कौन सी भाषाएं मिलेंगी?",
          a: "हम हिंदी, अंग्रेजी और मराठी में पूरी सहायता प्रदान करते हैं। आप किसी भी समय भाषा बदल सकते हैं।",
        },
        {
          q: "क्या AI 24/7 उपलब्ध है?",
          a: "हां! हमारा AI सहायता 24 घंटे, 7 दिन उपलब्ध है। आप किसी भी समय प्रश्न पूछ सकते हैं।",
        },
      ],
    },
    {
      category: "वकीलों से जुड़ना",
      categoryNum: "4",
      items: [
        {
          q: "क्या सभी वकील सत्यापित हैं?",
          a: "हां। हमारे सभी वकील सत्यापित हैं और उनके पास भारत बार काउंसिल से प्रमाणपत्र है।",
        },
        {
          q: "वकील से सलाह कैसे लें?",
          a: "1. 'वकील' पृष्ठ पर जाएं\n2. अपनी जरूरत के अनुसार वकील चुनें\n3. 'जुड़ें' बटन पर क्लिक करें\n4. स्वीकार होने पर आप चैट कर सकते हैं",
        },
        {
          q: "वकील से सलाह लेना कितना खर्चीला है?",
          a: "यह वकील पर निर्भर करता है। औसतन ₹500-1000 प्रति घंटा। लेकिन पहली बार मुफ्त परामर्श अक्सर मिलता है।",
        },
        {
          q: "क्या मुझे रीयल-टाइम चैट सुविधा मिलेगी?",
          a: "हां! एक बार जब वकील आपके अनुरोध को स्वीकार कर लेता है, तो आप रीयल-टाइम चैट में उनसे संवाद कर सकते हैं। आप ऑनलाइन/ऑफलाइन स्थिति भी देख सकते हैं।",
        },
      ],
    },
    {
      category: "दस्तावेज़ अपलोड करना",
      categoryNum: "5",
      items: [
        {
          q: "कौन सी फाइलें अपलोड कर सकते हैं?",
          a: "आप PDF, JPG, PNG, DOCX, और TXT फाइलें अपलोड कर सकते हैं। अधिकतम फाइल साइज 10MB है।",
        },
        {
          q: "AI दस्तावेजों का विश्लेषण कैसे करता है?",
          a: "AI स्वचालित रूप से दस्तावेज़ को स्कैन करता है, OCR के माध्यम से पाठ निकालता है, और इसे सरल भाषा में सारांश देता है।",
        },
        {
          q: "क्या हाथ से लिखे दस्तावेज़ को स्कैन किया जा सकता है?",
          a: "हां! हमारी OCR तकनीक हाथ से लिखे दस्तावेजों को पहचान सकती है। बस स्पष्ट तस्वीरें लें और अपलोड करें।",
        },
      ],
    },
    {
      category: "सुरक्षा और गोपनीयता",
      categoryNum: "6",
      items: [
        {
          q: "क्या मेरा डेटा सुरक्षित है?",
          a: "हां। हम आपके डेटा को एन्क्रिप्ट करते हैं और सभी गोपनीयता कानूनों का पालन करते हैं। हम कभी भी आपकी जानकारी बेचते या साझा नहीं करते।",
        },
        {
          q: "क्या NyayaMitra में डेटा उल्लंघन की संभावना है?",
          a: "हम उद्योग-मानक सुरक्षा प्रथाएं अपनाते हैं। हालांकि, यदि कोई समस्या हो, तो हम तुरंत सभी उपयोगकर्ताओं को सूचित करेंगे।",
        },
        {
          q: "क्या मेरी वकील-ग्राहक गोपनीयता सुरक्षित है?",
          a: "हां! वकील-ग्राहक संचार पूरी तरह से एन्क्रिप्ट और गोपनीय है, जैसे अन्य कानूनी सेवाओं में होता है।",
        },
      ],
    },
    {
      category: "भुगतान & सदस्यता",
      categoryNum: "7",
      items: [
        {
          q: "मुझे कौन सी सदस्यता चुननी चाहिए?",
          a: "शुरुआत के लिए मुफ्त प्लान पर्याप्त है। यदि आप अधिक चाहते हैं तो प्रो प्लान लें।",
        },
        {
          q: "मैं किसी समय अपनी सदस्यता रद्द कर सकता हूं?",
          a: "हां, बिना किसी सवाल के। अपनी सेटिंग में जाएं और 'सदस्यता रद्द करें' चुनें।",
        },
        {
          q: "क्या कोई छिपे हुए शुल्क हैं?",
          a: "नहीं! हम पूरी तरह स्वच्छ हैं। सभी शुल्क स्पष्ट रूप से बताए जाते हैं। कोई छिपे हुए या अप्रत्याशित शुल्क नहीं।",
        },
      ],
    },
    {
      category: "तकनीकी समर्थन",
      categoryNum: "8",
      items: [
        {
          q: "क्या कोई मोबाइल ऐप है?",
          a: "वर्तमान में, NyayaMitra एक वेब-आधारित मंच है। हम जल्द ही मोबाइल ऐप लॉन्च करने की योजना बना रहे हैं।",
        },
        {
          q: "अगर मुझे कोई समस्या हो तो मैं क्या करूं?",
          a: "हमारी सहायता टीम हमेशा मदद के लिए तैयार है। 'संपर्क करें' पृष्ठ से हमसे संपर्क करें या support@nyayamitra.com पर ईमेल करें।",
        },
        {
          q: "क्या NyayaMitra सभी ब्राउज़रों पर काम करता है?",
          a: "हां! NyayaMitra Chrome, Firefox, Safari, Edge और अन्य आधुनिक ब्राउज़रों पर पूरी तरह से काम करता है।",
        },
      ],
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
            अक्सर पूछे जाने वाले सवाल
          </h1>
          <p className="text-xl text-gray-300">
            अपने सभी सवालों के जवाब यहाँ खोजें
          </p>
        </motion.div>
      </div>

      {/* FAQ Content */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto space-y-12">
          {faqs.map((section, sectionIdx) => (
            <motion.div
              key={sectionIdx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: sectionIdx * 0.1 }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-gradient-saffron rounded-full flex items-center justify-center text-white text-xl font-bold flex-shrink-0">
                  {section.categoryNum}
                </div>
                <h2 className="text-3xl font-bold text-gradient-saffron">
                  {section.category}
                </h2>
              </div>

              <div className="space-y-4">
                {section.items.map((item, itemIdx) => (
                  <motion.div
                    key={itemIdx}
                    className="gradient-card border border-accent-light rounded-xl overflow-hidden"
                  >
                    <button
                      onClick={() =>
                        setOpenIndex(
                          openIndex === `${sectionIdx}-${itemIdx}`
                            ? null
                            : `${sectionIdx}-${itemIdx}`
                        )
                      }
                      className="w-full px-6 py-4 flex items-center justify-between hover:bg-orange-500/5 transition"
                    >
                      <h3 className="text-lg font-semibold text-left">
                        {item.q}
                      </h3>
                      <motion.span
                        animate={{
                          rotate:
                            openIndex === `${sectionIdx}-${itemIdx}` ? 180 : 0,
                        }}
                        className="text-2xl text-orange-400 flex-shrink-0 ml-4"
                      >
                        ▼
                      </motion.span>
                    </button>

                    <motion.div
                      initial={false}
                      animate={{
                        height:
                          openIndex === `${sectionIdx}-${itemIdx}` ? "auto" : 0,
                      }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden border-t border-accent-light"
                    >
                      <p className="px-6 py-4 text-gray-300 whitespace-pre-line">
                        {item.a}
                      </p>
                    </motion.div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Still Need Help */}
      <section className="py-16 px-6 bg-black/30">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto gradient-card border border-accent-light rounded-2xl p-12 text-center"
        >
          <h2 className="text-3xl font-bold mb-4">अभी भी सवाल हैं?</h2>
          <p className="text-gray-300 mb-6">
            हमारी सहायता टीम सहायता के लिए तैयार है
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="btn-primary">
              संपर्क करें
            </Link>
            <Link to="/chat" className="btn-secondary">
              AI से बात करें
            </Link>
          </div>
        </motion.div>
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
