import React, { useEffect, useState } from "react";
import api from "../utils/api";
import { useNavigate } from "react-router-dom";

export default function Lawyers() {
  const [loadingId, setLoadingId] = useState(null);
  const [feedback, setFeedback] = useState({});
  const [lawyers, setLawyers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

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
      setFeedback((f) => ({ ...f, [lawyer._id]: "Request sent! Go to Connections to chat once accepted." }));
    } catch (err) {
      setFeedback((f) => ({ ...f, [lawyer._id]: err.response?.data?.message || "Could not send request" }));
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center p-8">
      <h1 className="text-4xl font-bold mb-8">Our Lawyers</h1>
      {error && <div className="text-red-400 mb-4">{error}</div>}
      {loading && <div className="text-gray-400 mb-4">Loading...</div>}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-6xl">
        {lawyers.map(lawyer => (
          <div key={lawyer._id} className="bg-gray-900 rounded-xl p-6 shadow-lg flex flex-col">
            <h2 className="text-2xl font-semibold mb-2">{lawyer.name}</h2>
            <p className="text-indigo-400 font-medium mb-1">{lawyer.role === 'lawyer' ? 'Attorney-at-Law' : lawyer.role}</p>
            <p className="mb-1"><span className="font-semibold">Location:</span> {lawyer.location || '—'}</p>
            <p className="mb-1"><span className="font-semibold">Language:</span> {lawyer.language?.toUpperCase() || 'EN'}</p>
            <button
              className="mt-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-4 rounded-lg transition disabled:opacity-50"
              onClick={() => handleConnect(lawyer)}
              disabled={loadingId === lawyer._id}
            >
              {loadingId === lawyer._id ? "Connecting..." : "Connect"}
            </button>
            {feedback[lawyer._id] && (
              <div className="mt-2 text-sm text-green-400">{feedback[lawyer._id]}</div>
            )}
          </div>
        ))}
        {!loading && lawyers.length === 0 && (
          <div className="text-gray-400">No lawyers found. Ask admin to seed lawyers.</div>
        )}
      </div>
    </div>
  );
}
