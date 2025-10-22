import React, { useEffect, useMemo, useState } from 'react';
import { autoDetectCompetitors } from '../utils/trendsProvider';

const Chip = ({ children }) => (
  <span className="px-3 py-1 rounded-full text-xs bg-[#282828] text-[#b3b3b3]">{children}</span>
);

export default function CompetitorsListSection() {
  const [baseTerms, setBaseTerms] = useState(['Vitalis', 'Romano', 'Sumber Ayu']);
  const [data, setData] = useState({ competitors: [], byBase: {}, geo: 'ID' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [newBaseTerm, setNewBaseTerm] = useState('');

  useEffect(() => {
    let cancelled = false;
    async function run() {
      setLoading(true);
      setError(null);
      try {
        const res = await autoDetectCompetitors(baseTerms, 'ID');
        if (!cancelled) setData(res || { competitors: [], byBase: {}, geo: 'ID' });
      } catch (e) {
        if (!cancelled) setError('Failed to detect competitors');
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    run();
    return () => { cancelled = true; };
  }, [baseTerms]);

  const grouped = useMemo(() => {
    const out = [];
    Object.entries(data.byBase || {}).forEach(([base, list]) => {
      out.push({ base, list });
    });
    return out;
  }, [data]);

  const addBase = () => {
    const t = newBaseTerm.trim();
    if (!t) return;
    if (!baseTerms.map((x) => x.toLowerCase()).includes(t.toLowerCase())) {
      setBaseTerms((prev) => [...prev, t]);
    }
    setNewBaseTerm('');
  };

  const removeBase = (term) => {
    setBaseTerms((prev) => prev.filter((x) => x.toLowerCase() !== term.toLowerCase()));
  };

  return (
    <div className="bg-[#1c1c1c] rounded-xl p-6 shadow-lg">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Competitors (Auto-Detected)</h2>
          <p className="text-[#b3b3b3] text-sm">Based on your base brands, we suggest competitors.</p>
        </div>
      </div>

      <div className="mb-4">
        <div className="flex gap-2 flex-wrap mb-2">
          {baseTerms.map((t) => (
            <button key={t} onClick={() => removeBase(t)} className="px-3 py-1 rounded-full text-xs bg-[#282828] text-[#b3b3b3] hover:bg-[#333]">
              {t} ×
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <input
            value={newBaseTerm}
            onChange={(e) => setNewBaseTerm(e.target.value)}
            placeholder="Add base brand (e.g., Dove)"
            className="flex-1 bg-[#0f0f0f] border border-[#333] rounded-lg px-3 py-2 text-sm text-white placeholder-[#777] focus:outline-none"
          />
          <button onClick={addBase} className="px-3 py-2 rounded-lg bg-[#E91E63] text-white text-sm hover:bg-[#d81b60]">Add</button>
        </div>
      </div>

      {loading && (
        <div className="text-[#b3b3b3] text-sm">Detecting competitors…</div>
      )}
      {error && (
        <div className="text-red-400 text-sm">{error}</div>
      )}

      {!loading && !error && grouped.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {grouped.map(({ base, list }) => (
            <div key={base} className="bg-[#181818] rounded-lg p-4">
              <h3 className="text-lg font-semibold text-white mb-2">{base}</h3>
              <div className="flex flex-wrap gap-2">
                {list.map((c) => (
                  <Chip key={`${base}-${c}`}>{c}</Chip>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && !error && grouped.length === 0 && (
        <div className="text-[#b3b3b3] text-sm">No competitors detected for the selected base brands.</div>
      )}

      <div className="mt-6 text-xs text-[#888]">Geo: {data.geo || 'ID'}</div>
    </div>
  );
}