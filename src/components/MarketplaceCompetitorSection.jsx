import React, { useEffect, useMemo, useState } from 'react';
import BarChart from './BarChart';
import { autoDetectMarketplaceCompetitors } from '../utils/trendsProvider';

export default function MarketplaceCompetitorSection() {
  const [baseTerms, setBaseTerms] = useState(['Vitalis', 'Romano', 'Sumber Ayu']);
  const [data, setData] = useState({ marketplaces: [], byMarketplace: {}, geo: 'ID' });
  const [selectedMarketplaces, setSelectedMarketplaces] = useState([]);
  const [selectedGeo, setSelectedGeo] = useState('ID');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [newBaseTerm, setNewBaseTerm] = useState('');

  useEffect(() => {
    let cancelled = false;
    async function run() {
      setLoading(true);
      setError(null);
      try {
        const res = await autoDetectMarketplaceCompetitors(baseTerms, selectedGeo);
        if (!cancelled) {
          setData(res || { marketplaces: [], byMarketplace: {}, geo: selectedGeo });
          // Initialize selected marketplaces if empty
          if (!selectedMarketplaces.length && (res?.marketplaces || []).length) {
            setSelectedMarketplaces(res.marketplaces);
          }
        }
      } catch (e) {
        if (!cancelled) setError('Failed to load marketplace competitor analysis');
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    run();
    return () => { cancelled = true; };
  }, [baseTerms, selectedGeo]);

  const topLeaders = useMemo(() => {
    const out = [];
    (data.marketplaces || []).forEach((mkt) => {
      const list = data.byMarketplace?.[mkt] || [];
      if (list.length) out.push({ marketplace: mkt, leader: list[0] });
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

  const toggleMarketplace = (mkt) => {
    setSelectedMarketplaces((prev) => {
      const has = prev.includes(mkt);
      if (has) return prev.filter((x) => x !== mkt);
      return [...prev, mkt];
    });
  };

  return (
    <div className="bg-[#1c1c1c] rounded-xl p-6 shadow-lg">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Marketplace Competitors</h2>
          <p className="text-[#b3b3b3] text-sm">Analysis of competitors across major marketplaces in Indonesia.</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4">
        <div className="flex items-center gap-2">
          <span className="text-xs text-[#b3b3b3]">Geo:</span>
          {['ID', 'MY', 'SG'].map((g) => (
            <button
              key={g}
              onClick={() => setSelectedGeo(g)}
              className={`px-3 py-1 rounded-full text-xs ${selectedGeo === g ? 'bg-[#E91E63] text-white' : 'bg-[#282828] text-[#b3b3b3] hover:bg-[#333]'}`}
            >{g}</button>
          ))}
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs text-[#b3b3b3]">Marketplaces:</span>
          {(data.marketplaces || []).map((mkt) => (
            <button
              key={mkt}
              onClick={() => toggleMarketplace(mkt)}
              className={`px-3 py-1 rounded-full text-xs ${selectedMarketplaces.includes(mkt) ? 'bg-[#1ED760] text-black' : 'bg-[#282828] text-[#b3b3b3] hover:bg-[#333]'}`}
            >{mkt}</button>
          ))}
          {!!(data.marketplaces || []).length && (
            <button
              onClick={() => setSelectedMarketplaces(data.marketplaces)}
              className="px-3 py-1 rounded-full text-xs bg-[#282828] text-[#b3b3b3] hover:bg-[#333]"
            >Select All</button>
          )}
          {!!selectedMarketplaces.length && (
            <button
              onClick={() => setSelectedMarketplaces([])}
              className="px-3 py-1 rounded-full text-xs bg-[#282828] text-[#b3b3b3] hover:bg-[#333]"
            >Clear</button>
          )}
        </div>
      </div>

      {/* Base brand management */}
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
        <div className="text-[#b3b3b3] text-sm">Loading marketplace competitor analysis…</div>
      )}
      {error && (
        <div className="text-red-400 text-sm">{error}</div>
      )}

      {!loading && !error && topLeaders.filter(({ marketplace }) => selectedMarketplaces.includes(marketplace)).length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {topLeaders.filter(({ marketplace }) => selectedMarketplaces.includes(marketplace)).map(({ marketplace, leader }) => (
            <div key={marketplace} className="bg-[#181818] rounded-lg p-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-white">{marketplace}</h3>
                <span className="text-xs text-[#b3b3b3]">Top competitor</span>
              </div>
              <div className="mt-2">
                <div className="text-white text-xl font-semibold">{leader.term}</div>
                <div className="text-[#b3b3b3] text-sm">Score {leader.score} • Stores {leader.storeCount} • Rating {leader.rating}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && !error && selectedMarketplaces.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {selectedMarketplaces.map((mkt) => {
            const list = data.byMarketplace?.[mkt] || [];
            return (
              <div key={mkt} className="bg-[#181818] rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-semibold">{mkt} — Top Competitors</h3>
                  <span className="text-xs text-[#b3b3b3]">Geo: {selectedGeo}</span>
                </div>
                <div className="h-48">
                  <BarChart
                    data={list.map((x) => ({ label: x.term, value: x.score }))}
                    xLabel="Competitor"
                    yLabel="Marketplace Score"
                    color="#03A9F4"
                    horizontal
                  />
                </div>
                <div className="mt-3 overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-[#333] text-[#b3b3b3]">
                        <th className="py-1 pr-2">Competitor</th>
                        <th className="py-1 pr-2">Score</th>
                        <th className="py-1 pr-2">Stores</th>
                        <th className="py-1 pr-2">Rating</th>
                      </tr>
                    </thead>
                    <tbody>
                      {list.map((x) => (
                        <tr key={`${mkt}-${x.term}`} className="border-b border-[#222]">
                          <td className="py-1 pr-2 text-white">{x.term}</td>
                          <td className="py-1 pr-2">{x.score}</td>
                          <td className="py-1 pr-2">{x.storeCount}</td>
                          <td className="py-1 pr-2">{x.rating}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {!loading && !error && (data.marketplaces || []).length === 0 && (
        <div className="text-[#b3b3b3] text-sm">No marketplace data available for the selected base brands.</div>
      )}

      <div className="mt-6 text-xs text-[#888]">Geo: {selectedGeo}</div>
    </div>
  );
}