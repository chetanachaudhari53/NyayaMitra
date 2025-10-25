import React, { useEffect, useState } from "react";
import api from "../utils/api";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

const getContent = (en, hi, mr) => {
  return { en, hi, mr };
};

export default function Lawyers() {
  const { language } = useLanguage();
  const [loadingId, setLoadingId] = useState(null);
  const [feedback, setFeedback] = useState({});
  const [lawyers, setLawyers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filterSpecialization, setFilterSpecialization] = useState("All");
  const navigate = useNavigate();

  const specializations = [
    getContent("All", "सभी", "सर्व"),
    getContent("Family", "परिवार", "कुटुंब"),
    getContent("Property", "संपत्ति", "मालमत्ता"),
    getContent("Tax", "कर", "कर"),
    getContent("Criminal", "अपराधी", "गुन्हेगारी"),
    getContent("Labor", "श्रम", "श्रम"),
    getContent("Cyber", "साइबर", "सायबर"),
  ];

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await api.get("/users/lawyers");
        setLawyers(res.data.lawyers || []);
      } catch (err) {
        setError(err.response?.data?.message || "Could not load lawyers");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const handleConnect = async (lawyer) => {
    setLoadingId(lawyer._id);
    setFeedback((f) => ({ ...f, [lawyer._id]: null }));
    try {
      await api.post("/connections/request", { lawyerId: lawyer._id });
      setFeedback((f) => ({
        ...f,
        [lawyer._id]:
          "✓ Request sent! Go to Connections to start chatting.",
      }));
      setTimeout(() => {
        navigate("/connections");
      }, 2000);
    } catch (err) {
      setFeedback((f) => ({
        ...f,
        [lawyer._id]: err.response?.data?.message || "Could not send request",
      }));
    } finally {
      setLoadingId(null);
    }
  };

  const specValue = filterSpecialization[language] || filterSpecialization;
  const filteredLawyers =
    specValue === "All"
      ? lawyers
      : lawyers.filter((l) => {
          const lawyerSpec = l.specialization?.[language] || l.specialization;
          return lawyerSpec === specValue;
        });

  const getText = (obj) => obj?.[language] || obj?.en || obj;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-blue-950 to-gray-950 text-white mt-16">
      {/* Header */}
      <div className="pt-20 pb-12 px-6 bg-black/30 border-b border-gray-700/50">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            Verified{" "}
            <span className="bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent">
              Legal Experts
            </span>
          </h1>
          <p className="text-xl text-gray-300">
            Connect with experienced lawyers across India instantly
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="sticky top-16 py-6 px-6 bg-gradient-to-br from-gray-950 via-blue-950 to-gray-950/95 backdrop-blur-sm z-30 border-b border-gray-700/50">
        <div className="max-w-6xl mx-auto">
          <p className="text-sm text-gray-400 mb-4 font-semibold">
            Filter by specialization:
          </p>
          <div className="flex flex-wrap gap-3">
            {specializations.map((spec, idx) => {
              const specText = getText(spec);
              return (
                <button
                  key={idx}
                  onClick={() => setFilterSpecialization(spec)}
                  className={`px-6 py-2 rounded-full font-semibold transition-all ${
                    filterSpecialization === spec
                      ? "bg-gradient-to-r from-orange-500 to-orange-600 text-black shadow-lg shadow-orange-500/30"
                      : "bg-gray-800 text-white border border-gray-600 hover:border-orange-400 hover:text-orange-400"
                  }`}
                >
                  {specText}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Error State */}
      {error && (
        <div className="max-w-6xl mx-auto px-6 py-4 mt-6 bg-red-900/20 border border-red-500/30 text-red-300 rounded-lg">
          ⚠️ {error}
        </div>
      )}

      {/* Loading State */}
      {loading ? (
        <div className="max-w-6xl mx-auto px-6 py-20 text-center">
          <div className="inline-block">
            <div className="w-12 h-12 border-4 border-orange-400/20 border-t-orange-400 rounded-full animate-spin mb-4"></div>
            <p className="text-gray-400">Loading lawyers...</p>
          </div>
        </div>
      ) : filteredLawyers.length === 0 ? (
        <div className="max-w-6xl mx-auto px-6 py-20 text-center">
          <div className="w-20 h-20 bg-orange-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-4xl">🔍</span>
          </div>
          <h3 className="text-2xl font-bold mb-2">No lawyers found</h3>
          <p className="text-gray-400">
            Try a different specialization or view all lawyers
          </p>
        </div>
      ) : (
        /* Lawyers Grid */
        <section className="py-16 px-6 pb-20">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredLawyers.map((lawyer) => (
                <div
                  key={lawyer._id}
                  className="group bg-gray-900/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-gray-700/50 hover:border-orange-500/50 transition-all hover:-translate-y-2"
                >
                  {/* Profile Header */}
                  <div className="h-24 bg-gradient-to-br from-orange-500/20 to-orange-600/10 relative overflow-hidden border-b border-gray-700/50">
                    <div className="absolute inset-0 opacity-5">
                      <div className="w-full h-full bg-gradient-to-br from-orange-400 to-orange-600"></div>
                    </div>
                  </div>

                  {/* Profile Info */}
                  <div className="px-6 pb-6">
                    <div className="flex justify-between items-start mb-4 -mt-10 relative z-10">
                      <div className="w-20 h-20 bg-gradient-to-br from-orange-400 to-orange-600 rounded-xl flex items-center justify-center text-3xl font-bold shadow-lg border-2 border-gray-900">
                        {lawyer.name?.charAt(0)?.toUpperCase() || "L"}
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-semibold text-orange-400">
                          ★★★★★
                        </div>
                        <div className="text-xs text-gray-500">5.0/5</div>
                      </div>
                    </div>

                    <h3 className="text-xl font-bold mb-1">{lawyer.name || "Lawyer Name"}</h3>
                    <p className="text-orange-400 font-semibold text-sm mb-2">
                      {lawyer.specialization || "General Law"}
                    </p>
                    <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                      {lawyer.location || "India"}
                    </p>

                    {/* Contact Info */}
                    <div className="bg-gray-800/50 rounded-lg p-3 mb-4 space-y-2 border border-gray-700/50">
                      {lawyer.email && (
                        <div className="text-xs text-gray-300">
                          <span className="text-orange-400 font-semibold">Email:</span>
                          <br />
                          <a href={`mailto:${lawyer.email}`} className="text-blue-400 hover:text-blue-300 break-all">
                            {lawyer.email}
                          </a>
                        </div>
                      )}
                      {lawyer.phone && (
                        <div className="text-xs text-gray-300">
                          <span className="text-orange-400 font-semibold">Phone:</span>
                          <br />
                          <a href={`tel:${lawyer.phone}`} className="text-blue-400 hover:text-blue-300">
                            {lawyer.phone}
                          </a>
                        </div>
                      )}
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-3 py-3 border-y border-gray-700/50 mb-4">
                      <div className="text-center">
                        <div className="text-lg font-bold text-orange-400">
                          {lawyer.experience || "8"}+
                        </div>
                        <div className="text-xs text-gray-500">Years</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-bold text-orange-400">
                          {lawyer.casesResolved || "250"}+
                        </div>
                        <div className="text-xs text-gray-500">Cases</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-bold text-orange-400">
                          {lawyer.rating || "98"}%
                        </div>
                        <div className="text-xs text-gray-500">Rating</div>
                      </div>
                    </div>

                    {/* Feedback Message */}
                    {feedback[lawyer._id] && (
                      <div
                        className={`mb-4 p-3 rounded-lg text-sm border ${
                          feedback[lawyer._id].includes("✓")
                            ? "bg-green-500/20 text-green-300 border-green-500/30"
                            : "bg-red-500/20 text-red-300 border-red-500/30"
                        }`}
                      >
                        {feedback[lawyer._id]}
                      </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex gap-3">
                      <button
                        onClick={() => handleConnect(lawyer)}
                        disabled={loadingId === lawyer._id}
                        className="flex-1 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 disabled:opacity-50 disabled:cursor-not-allowed text-black font-bold py-2 px-4 rounded-lg transition-all flex items-center justify-center gap-2"
                      >
                        {loadingId === lawyer._id ? (
                          <>
                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                            Connecting...
                          </>
                        ) : (
                          <>Connect</>
                        )}
                      </button>
                      <button
                        onClick={() => {
                          if (lawyer.email) {
                            window.open(`mailto:${lawyer.email}`, "_blank");
                          }
                        }}
                        className="flex-1 bg-gray-800 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded-lg transition-all border border-gray-600"
                      >
                        Email
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Stats Footer */}
            <div className="mt-16 bg-gray-900/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50 text-center">
              <h3 className="text-3xl font-bold mb-6">Our Lawyer Network</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="p-4">
                  <div className="text-4xl font-bold bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent mb-2">
                    {lawyers.length}+
                  </div>
                  <p className="text-gray-400 font-semibold">Verified Lawyers</p>
                </div>
                <div className="p-4">
                  <div className="text-4xl font-bold bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent mb-2">
                    50+
                  </div>
                  <p className="text-gray-400 font-semibold">Legal Fields</p>
                </div>
                <div className="p-4">
                  <div className="text-4xl font-bold bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent mb-2">
                    10K+
                  </div>
                  <p className="text-gray-400 font-semibold">Happy Clients</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="border-t border-gray-700/50 py-12 px-6 bg-black/50">
        <div className="max-w-6xl mx-auto text-center text-gray-500">
          <p>&copy; {new Date().getFullYear()} NyayaMitra - Your Legal Companion</p>
        </div>
      </footer>
    </div>
  );
}
