import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import api from "../utils/api";
import { useLanguage } from "../context/LanguageContext";

export default function Lawyers() {
  const { t } = useLanguage();
  const [lawyers, setLawyers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const fetchLawyers = async () => {
      try {
        const res = await api.get("/users/lawyers");
        setLawyers(res.data.lawyers || []);
      } catch (err) { console.error(err); } finally { setLoading(false); }
    };
    fetchLawyers();
  }, []);

  const handleConnect = async (lawyerId) => {
    try {
      await api.post("/connections/request", { lawyerId });
      alert("Request sent!");
    } catch (err) { alert(err.response?.data?.message || "Failed"); }
  };

  return (
    <div className="min-h-screen bg-black pt-24 pb-12 px-6">
      <div className="container mx-auto max-w-6xl">
        <header className="mb-12">
          <h1 className="text-4xl font-black text-white tracking-tighter">Verified <span className="text-gradient-saffron">Lawyers</span></h1>
          <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px] mt-1">Professional Network Access</p>
        </header>

        <div className="bg-gray-900 border border-gray-800 p-4 rounded-2xl mb-10 flex gap-4 shadow-xl">
          <input
            placeholder="Search expertise..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 bg-black border border-gray-800 rounded-xl px-4 py-3 outline-none focus:border-orange-500 transition text-white"
          />
        </div>

        {loading ? (
          <div className="text-center py-20 text-gray-600 font-black uppercase tracking-widest text-xs animate-pulse">Syncing Registry...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {lawyers.filter(l => l.name.toLowerCase().includes(searchTerm.toLowerCase()) || (l.specialization || "").toLowerCase().includes(searchTerm.toLowerCase())).map((l, i) => (
              <motion.div key={l._id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="bg-gray-900 border border-gray-800 p-8 rounded-[32px] hover:border-orange-500/50 transition-all shadow-2xl group">
                <div className="w-16 h-16 bg-black rounded-2xl flex items-center justify-center text-2xl mb-6 border border-gray-800 group-hover:scale-110 transition-transform">👨‍⚖️</div>
                <h3 className="text-xl font-black text-white mb-1">{l.name}</h3>
                <p className="text-orange-400 text-[10px] font-black uppercase tracking-widest mb-6">{l.specialization || "General"}</p>
                <button onClick={() => handleConnect(l._id)} className="w-full py-3 bg-white text-black font-black rounded-xl hover:bg-orange-500 transition uppercase text-xs tracking-widest">Connect</button>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
