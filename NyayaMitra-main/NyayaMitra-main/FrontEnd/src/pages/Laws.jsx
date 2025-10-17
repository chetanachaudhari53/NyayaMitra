import React, { useEffect, useState } from 'react';
import api from '../utils/api';

export default function Laws() {
  const [q, setQ] = useState('theft');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const search = async (evt) => {
    if (evt) evt.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await api.get('/laws/search', { params: { q } });
      setResults(res.data.results || []);
    } catch (e) {
      setError(e.response?.data?.message || 'Search failed');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    search();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-semibold mb-4">Search Laws</h1>
      <form onSubmit={search} className="flex gap-2 mb-4">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          className="flex-1 p-3 rounded-lg bg-gray-800 border border-gray-700"
          placeholder="Search query (e.g., theft, 65B, arrest)"
        />
        <button type="submit" className="bg-indigo-600 hover:bg-indigo-700 px-5 rounded-lg">Search</button>
      </form>
      {error && <div className="text-red-400 mb-2">{error}</div>}
      {loading && <div className="text-gray-400">Loading...</div>}
      <div className="space-y-4">
        {results.map((r) => (
          <div key={r._id} className="p-4 bg-gray-900 rounded-lg border border-gray-800">
            <div className="font-semibold">{r.act}{r.section ? `, Sec ${r.section}` : ''}{r.title ? ` — ${r.title}` : ''}</div>
            {r.text && <div className="text-sm text-gray-300 mt-1">{r.text.slice(0, 400)}{r.text.length > 400 ? '…' : ''}</div>}
            {r.sourceUrl && <a href={r.sourceUrl} target="_blank" rel="noreferrer" className="underline text-sm">Source</a>}
          </div>
        ))}
      </div>
    </div>
  );
}
