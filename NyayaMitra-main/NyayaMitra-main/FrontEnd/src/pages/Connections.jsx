import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import api from "../utils/api";
import { useAuth } from "../context/AuthContext";

export default function Connections() {
  const { user } = useAuth();
  const [connections, setConnections] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchConnections = async () => {
      try {
        const res = await api.get("/connections");
        setConnections(res.data.connections || []);
      } catch (err) { console.error(err); } finally { setLoading(false); }
    };
    fetchConnections();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await api.patch(`/connections/${id}/status`, { status });
      setConnections(prev => prev.map(c => c._id === id ? { ...c, status } : c));
    } catch (err) { alert("Error"); }
  };

  return (
    <div className="min-h-screen bg-black pt-24 pb-12 px-6 text-white">
      <div className="container mx-auto max-w-5xl">
        <header className="mb-12">
          <h1 className="text-4xl font-black tracking-tighter">My <span className="text-gradient-saffron">Connections</span></h1>
          <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px] mt-1">Active Consultations</p>
        </header>

        {loading ? (
          <div className="text-center py-20 opacity-30 font-black uppercase text-xs">Syncing...</div>
        ) : connections.length === 0 ? (
          <div className="bg-gray-900 border border-gray-800 p-16 rounded-[40px] text-center shadow-2xl">
            <p className="text-gray-400 font-bold mb-8">No active legal connections.</p>
            <Link to="/lawyers" className="px-10 py-4 bg-white text-black font-black rounded-xl hover:bg-orange-500 transition shadow-lg">Browse Experts</Link>
          </div>
        ) : (
          <div className="space-y-4">
            {connections.map((c, i) => {
              const other = user.role === 'lawyer' ? c.user : c.lawyer;
              return (
                <motion.div key={c._id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }} className="bg-gray-900 border border-gray-800 p-6 rounded-3xl flex items-center gap-6 shadow-2xl">
                  <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center text-xl">👤</div>
                  <div className="flex-1">
                    <h3 className="text-lg font-black">{other?.name}</h3>
                    <p className="text-xs text-gray-400">{other?.email}</p>
                  </div>
                  <div className="text-right">
                    <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border ${c.status === 'accepted' ? 'border-emerald-500/30 text-emerald-400 bg-emerald-500/10' : 'border-orange-500/30 text-orange-400 bg-orange-500/10'}`}>{c.status}</span>
                  </div>
                  {c.status === 'accepted' && (
                    <Link to="/chat" className="px-4 py-2 bg-gradient-saffron text-black text-xs font-black rounded-lg shadow-lg">Chat</Link>
                  )}
                  {user.role === 'lawyer' && c.status === 'pending' && (
                    <div className="flex gap-2">
                      <button onClick={() => updateStatus(c._id, 'accepted')} className="px-4 py-2 bg-white text-black text-xs font-black rounded-lg">Accept</button>
                      <button onClick={() => updateStatus(c._id, 'rejected')} className="px-4 py-2 bg-gray-800 text-gray-400 text-xs font-black rounded-lg">Reject</button>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
