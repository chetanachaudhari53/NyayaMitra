import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import api from "../utils/api";

export default function AdminDashboard() {
  const [pendingLawyers, setPendingLawyers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPending = async () => {
      try {
        const res = await api.get("/users/admin/lawyers/pending");
        setPendingLawyers(res.data.lawyers || []);
      } catch (err) { console.error(err); } finally { setLoading(false); }
    };
    fetchPending();
  }, []);

  const handleAction = async (id, action) => {
    try {
      await api.patch(`/users/admin/lawyers/${id}/${action === "approve" ? "approve" : "reject"}`, { notes: "Admin action" });
      setPendingLawyers(prev => prev.filter(l => l._id !== id));
    } catch (err) { alert("Action failed"); }
  };

  return (
    <div className="min-h-screen bg-black pt-24 pb-12 px-6 text-white">
      <div className="container mx-auto max-w-6xl">
        <header className="mb-12">
          <h1 className="text-4xl font-black tracking-tighter">Admin <span className="text-gradient-saffron">Portal</span></h1>
          <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px]">Verification Management</p>
        </header>

        <div className="bg-gray-900 border border-gray-800 rounded-[32px] overflow-hidden shadow-2xl">
          <div className="p-8 border-b border-gray-800 bg-gray-900/50">
            <h2 className="text-xl font-black">Pending Verifications</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-black/20 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                  <th className="px-8 py-4">Lawyer</th>
                  <th className="px-8 py-4">Expertise</th>
                  <th className="px-8 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800">
                {loading ? (
                  <tr><td colSpan="3" className="text-center py-20 opacity-30 text-xs font-black uppercase">Loading database...</td></tr>
                ) : pendingLawyers.length === 0 ? (
                  <tr><td colSpan="3" className="text-center py-20 opacity-30 text-xs font-black uppercase">No pending tasks</td></tr>
                ) : (
                  pendingLawyers.map((l) => (
                    <tr key={l._id} className="hover:bg-black/20 transition-colors">
                      <td className="px-8 py-6"><p className="font-bold">{l.name}</p><p className="text-xs text-gray-400">{l.email}</p></td>
                      <td className="px-8 py-6 text-xs text-gray-400">{l.specialization || "General"}</td>
                      <td className="px-8 py-6 text-right">
                        <div className="flex justify-end gap-2">
                          <button onClick={() => handleAction(l._id, "approve")} className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white text-[10px] font-black uppercase rounded-lg">Approve</button>
                          <button onClick={() => handleAction(l._id, "reject")} className="px-4 py-2 bg-gray-800 text-gray-400 text-[10px] font-black uppercase rounded-lg">Reject</button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
