import React, { useState, useEffect } from "react";
import api from "../utils/api";
import { motion, AnimatePresence } from "framer-motion";

export default function AdminDashboard() {
  const [allLawyers, setAllLawyers] = useState([]);
  const [activeTab, setActiveTab] = useState("pending");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [approvalNotes, setApprovalNotes] = useState({});
  const [rejectionReason, setRejectionReason] = useState({});
  const [processingId, setProcessingId] = useState(null);
  const [selectedLawyer, setSelectedLawyer] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterSpec, setFilterSpec] = useState("All");

  const user =
    typeof window !== "undefined"
      ? JSON.parse(localStorage.getItem("user") || "null")
      : null;

  const specializations = [
    "All",
    "Family",
    "Property",
    "Tax",
    "Criminal",
    "Labor",
    "Cyber",
  ];

  useEffect(() => {
    console.log('📋 Admin check - User:', user);
    if (user?.role !== "admin") {
      console.warn('⚠️ Not admin, redirecting to home');
      window.location.href = "/";
      return;
    }
    console.log('✓ Admin verified, loading dashboard');
    fetchLawyers();
    const interval = setInterval(fetchLawyers, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchLawyers = async () => {
    setLoading(true);
    setError("");
    try {
      console.log('📥 Fetching lawyers from admin endpoint...');
      const res = await api.get("/users/admin/lawyers");
      console.log('✓ Lawyers fetched:', res.data.lawyers.length);
      console.log('  Pending:', res.data.lawyers.filter(l => l.lawyerStatus === 'pending').length);
      console.log('  Approved:', res.data.lawyers.filter(l => l.lawyerStatus === 'approved').length);
      setAllLawyers(res.data.lawyers || []);
    } catch (err) {
      console.error('❌ Fetch error:', err.response?.data || err.message);
      setError(err.response?.data?.message || "Failed to load lawyers");
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (lawyerId) => {
    setProcessingId(lawyerId);
    try {
      const notes = approvalNotes[lawyerId] || "";
      console.log('📤 Approving lawyer:', lawyerId);
      const res = await api.patch(`/users/admin/lawyers/${lawyerId}/approve`, { notes });
      console.log('✓ Approval response:', res.data);
      setApprovalNotes((prev) => ({ ...prev, [lawyerId]: "" }));
      setSelectedLawyer(null);
      setSuccess("✓ Lawyer approved successfully!");
      setTimeout(() => setSuccess(""), 3000);
      await fetchLawyers();
    } catch (err) {
      console.error('❌ Approval error:', err.response?.data || err.message);
      setError(err.response?.data?.message || "Approval failed");
    } finally {
      setProcessingId(null);
    }
  };

  const handleReject = async (lawyerId, reason) => {
    if (!reason.trim()) {
      setError("Please provide a rejection reason");
      return;
    }
    setProcessingId(lawyerId);
    try {
      await api.patch(`/users/admin/lawyers/${lawyerId}/reject`, {
        reason: reason,
      });
      setRejectionReason((prev) => ({ ...prev, [lawyerId]: "" }));
      setSelectedLawyer(null);
      setSuccess("✗ Lawyer application rejected.");
      setTimeout(() => setSuccess(""), 3000);
      await fetchLawyers();
    } catch (err) {
      setError(err.response?.data?.message || "Rejection failed");
    } finally {
      setProcessingId(null);
    }
  };

  const getLawyersByStatus = (status) => {
    return allLawyers
      .filter((l) => l.lawyerStatus === status)
      .filter((l) =>
        l.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        l.email.toLowerCase().includes(searchTerm.toLowerCase())
      )
      .filter((l) =>
        filterSpec === "All" ? true : l.specialization === filterSpec
      );
  };

  const stats = [
    {
      label: "Pending",
      count: getLawyersByStatus("pending").length,
      color: "from-yellow-500/20 to-yellow-600/10",
      icon: "⏳",
    },
    {
      label: "Approved",
      count: getLawyersByStatus("approved").length,
      color: "from-green-500/20 to-green-600/10",
      icon: "✓",
    },
    {
      label: "Rejected",
      count: getLawyersByStatus("rejected").length,
      color: "from-red-500/20 to-red-600/10",
      icon: "✗",
    },
    {
      label: "Total",
      count: allLawyers.length,
      color: "from-orange-500/20 to-orange-600/10",
      icon: "👨‍⚖️",
    },
  ];

  const LawyerCard = ({ lawyer, isSelected }) => (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className={`card-base cursor-pointer group overflow-hidden ${
        isSelected ? "ring-2 ring-orange-400" : ""
      }`}
      onClick={() => setSelectedLawyer(lawyer)}
    >
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-lg bg-gradient-saffron flex items-center justify-center text-xl font-bold text-black">
              {lawyer.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">{lawyer.name}</h3>
              <p className="text-sm text-gray-400">{lawyer.email}</p>
            </div>
          </div>
        </div>
        <motion.span
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          className={`px-3 py-1 rounded-full text-xs font-bold border badge ${
            lawyer.lawyerStatus === "pending"
              ? "bg-yellow-500/20 border-yellow-500/30 text-yellow-300"
              : lawyer.lawyerStatus === "approved"
              ? "bg-green-500/20 border-green-500/30 text-green-300"
              : "bg-red-500/20 border-red-500/30 text-red-300"
          }`}
        >
          {lawyer.lawyerStatus?.toUpperCase()}
        </motion.span>
      </div>

      <div className="grid grid-cols-2 gap-3 py-3 border-y border-gray-700/50 mb-4">
        <div>
          <p className="text-xs text-gray-500 uppercase tracking-wide">
            Specialization
          </p>
          <p className="font-semibold text-orange-400">
            {lawyer.specialization || "N/A"}
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-500 uppercase tracking-wide">
            Location
          </p>
          <p className="font-semibold text-white">
            {lawyer.location || "N/A"}
          </p>
        </div>
      </div>

      {lawyer.lawyerVerificationNotes && (
        <div className="bg-gray-800/50 p-3 rounded-lg mb-3 border border-gray-700/50">
          <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">
            {lawyer.lawyerStatus === "approved"
              ? "Approval Notes"
              : "Rejection Reason"}
          </p>
          <p className="text-sm text-gray-300">
            {lawyer.lawyerVerificationNotes}
          </p>
        </div>
      )}

      <div className="text-xs text-gray-500">
        Applied on:{" "}
        {lawyer.createdAt
          ? new Date(lawyer.createdAt).toLocaleDateString()
          : "N/A"}
      </div>

      {lawyer.lawyerStatus === "pending" && (
        <div className="mt-4 pt-4 border-t border-gray-700/50">
          <p className="text-xs text-gray-400 mb-2">
            {isSelected
              ? "Click to view actions below"
              : "Click card to see action options"}
          </p>
        </div>
      )}
    </motion.div>
  );

  const SelectedLawyerPanel = ({ lawyer }) => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-orange-500/20 p-6 sticky top-24"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold">Review Application</h3>
        <button
          onClick={() => setSelectedLawyer(null)}
          className="text-gray-400 hover:text-white text-2xl font-bold"
        >
          ×
        </button>
      </div>

      <div className="space-y-4 mb-6">
        <div>
          <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">
            Full Name
          </p>
          <p className="text-lg font-semibold text-white">{lawyer.name}</p>
        </div>
        <div>
          <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">
            Email Address
          </p>
          <p className="text-white break-all">{lawyer.email}</p>
        </div>
        <div>
          <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">
            Specialization
          </p>
          <p className="text-orange-400 font-semibold">
            {lawyer.specialization}
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">
            Location
          </p>
          <p className="text-white">{lawyer.location}</p>
        </div>
        <div>
          <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">
            Phone
          </p>
          <p className="text-white">{lawyer.phone || "Not provided"}</p>
        </div>
      </div>

      {lawyer.lawyerStatus === "pending" && (
        <div className="space-y-4">
          <div>
            <label className="form-label required">Approval Notes</label>
            <textarea
              placeholder="Add verification notes, certifications verified, etc."
              value={approvalNotes[lawyer._id] || ""}
              onChange={(e) =>
                setApprovalNotes((prev) => ({
                  ...prev,
                  [lawyer._id]: e.target.value,
                }))
              }
              className="form-input min-h-24 resize-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleApprove(lawyer._id)}
              disabled={processingId === lawyer._id}
              className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition flex items-center justify-center gap-2"
            >
              {processingId === lawyer._id ? (
                <>
                  <div className="loading-spinner w-4 h-4"></div>
                  Approving...
                </>
              ) : (
                <>✓ Approve</>
              )}
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                const reason = window.prompt("Enter rejection reason:");
                if (reason !== null) {
                  handleReject(lawyer._id, reason);
                }
              }}
              disabled={processingId === lawyer._id}
              className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition flex items-center justify-center gap-2"
            >
              {processingId === lawyer._id ? (
                <>
                  <div className="loading-spinner w-4 h-4"></div>
                  Rejecting...
                </>
              ) : (
                <>✗ Reject</>
              )}
            </motion.button>
          </div>
        </div>
      )}

      {lawyer.lawyerStatus === "approved" && (
        <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4 text-center">
          <p className="text-green-400 font-semibold">✓ Approved</p>
          <p className="text-sm text-gray-400 mt-1">
            This lawyer is now visible in the public lawyers tab
          </p>
        </div>
      )}

      {lawyer.lawyerStatus === "rejected" && (
        <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4 text-center">
          <p className="text-red-400 font-semibold">✗ Rejected</p>
          <p className="text-sm text-gray-400 mt-1">
            This lawyer application has been rejected
          </p>
        </div>
      )}
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950 text-white mt-20 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-2">Admin Dashboard</h1>
          <p className="text-gray-400 text-lg">
            Manage lawyer applications and verify credentials
          </p>
        </motion.div>

        {/* Alerts */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mb-4 p-4 bg-red-500/20 border border-red-500/30 text-red-300 rounded-lg flex items-center gap-2"
            >
              <span className="text-xl">⚠️</span>
              {error}
            </motion.div>
          )}
          {success && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mb-4 p-4 bg-green-500/20 border border-green-500/30 text-green-300 rounded-lg flex items-center gap-2"
            >
              <span className="text-xl">{success.charAt(0)}</span>
              {success}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className={`bg-gradient-to-br ${stat.color} border border-gray-700/50 rounded-lg p-6 text-center`}
            >
              <div className="text-3xl mb-2">{stat.icon}</div>
              <p className="text-2xl font-bold text-white mb-1">{stat.count}</p>
              <p className="text-sm text-gray-400">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Tabs and Filters */}
        <div className="mb-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
            <div className="flex gap-2 border-b border-gray-700 flex-wrap">
              {["pending", "approved", "rejected"].map((tab) => (
                <motion.button
                  key={tab}
                  whileHover={{ y: -2 }}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-3 font-semibold transition border-b-2 relative ${
                    activeTab === tab
                      ? "border-orange-400 text-orange-400"
                      : "border-transparent text-gray-400 hover:text-gray-300"
                  }`}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  {getLawyersByStatus(tab).length > 0 && (
                    <span className="ml-2 inline-block bg-orange-500 text-black text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
                      {getLawyersByStatus(tab).length}
                    </span>
                  )}
                </motion.button>
              ))}
            </div>

            <div className="flex gap-2 w-full md:w-auto">
              <input
                type="text"
                placeholder="Search by name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="form-input flex-1 md:flex-none"
              />
              <select
                value={filterSpec}
                onChange={(e) => setFilterSpec(e.target.value)}
                className="form-input"
              >
                {specializations.map((spec) => (
                  <option key={spec} value={spec}>
                    {spec}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Lawyers List */}
          <div className="lg:col-span-2">
            {loading ? (
              <div className="text-center py-12">
                <div className="loading-spinner-lg mx-auto mb-4"></div>
                <p className="text-gray-400">Loading lawyers...</p>
              </div>
            ) : getLawyersByStatus(activeTab).length === 0 ? (
              <div className="text-center py-12 bg-gray-800/30 rounded-lg border border-gray-700/50">
                <div className="text-4xl mb-3">📋</div>
                <p className="text-gray-400 text-lg">No {activeTab} lawyers</p>
              </div>
            ) : (
              <motion.div layout className="space-y-4">
                <AnimatePresence>
                  {getLawyersByStatus(activeTab).map((lawyer) => (
                    <LawyerCard
                      key={lawyer._id}
                      lawyer={lawyer}
                      isSelected={selectedLawyer?._id === lawyer._id}
                    />
                  ))}
                </AnimatePresence>
              </motion.div>
            )}
          </div>

          {/* Right Panel */}
          <div>
            <AnimatePresence>
              {selectedLawyer ? (
                <SelectedLawyerPanel lawyer={selectedLawyer} />
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="bg-gray-800/30 rounded-2xl border border-gray-700/50 p-6 text-center"
                >
                  <div className="text-4xl mb-3">👆</div>
                  <p className="text-gray-400">
                    Select a lawyer to review their application
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
