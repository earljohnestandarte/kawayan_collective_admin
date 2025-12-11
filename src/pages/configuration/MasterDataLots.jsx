import React, { useEffect, useState } from 'react';
import api from '../../services/apiService';

export const MasterDataLots = () => {
  const [lots, setLots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    api.get('/ref/lots')
      .then((data) => {
        if (!mounted) return;
        // API returns { success, message, data: [...] }
        const list = Array.isArray(data)
          ? data
          : (Array.isArray(data?.data) ? data.data : (data?.rows || []));
        setLots(list);
      })
      .catch((err) => {
        setError(err.message || 'Failed to load lots');
      })
      .finally(() => setLoading(false));

    return () => { mounted = false; };
  }, []);

  return (
    <div className="max-w-6xl mx-auto animate-in fade-in duration-300">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold">Master Data — Lots</h1>
          <p className="text-sm text-slate-500">Reference list of lots (read-only view).</p>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
        <div className="p-4 border-b bg-slate-50">List of Lots</div>
        <div className="overflow-x-auto">
          {loading ? (
            <div className="p-6 text-center">Loading…</div>
          ) : error ? (
            <div className="p-6 text-center text-red-600">{error}</div>
          ) : lots.length === 0 ? (
            <div className="p-6 text-center text-slate-500">No lots found.</div>
          ) : (
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-medium tracking-wide border-b border-slate-100">
                <tr>
                  <th className="px-4 py-3">ID</th>
                  <th className="px-4 py-3">Organization</th>
                  <th className="px-4 py-3">Municipality</th>
                  <th className="px-4 py-3">Latitude</th>
                  <th className="px-4 py-3">Longitude</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {lots.map((lot) => (
                  <tr key={lot.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-medium">{lot.id}</td>
                    <td className="px-4 py-3">{lot.organization_id || lot.organization || '—'}</td>
                    <td className="px-4 py-3">{lot.municipality}</td>
                    <td className="px-4 py-3">{lot.latitude}</td>
                    <td className="px-4 py-3">{lot.longitude}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default MasterDataLots;
