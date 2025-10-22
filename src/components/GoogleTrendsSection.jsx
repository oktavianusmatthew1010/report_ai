import React, { useEffect, useMemo, useState } from 'react';
import LineChart from './LineChart';
import MultiLineChart from './MultiLineChart';
import BarChart from './BarChart';
import { fetchInterestOverTime, summarizeSeries } from '../utils/trendsProvider';

const TERMS = ['Vitalis', 'Romano', 'Sumber Ayu'];

const GoogleTrendsSection = () => {
  const [series, setSeries] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [geo] = useState('ID');
  const [competitorTerms, setCompetitorTerms] = useState(['Dove', 'Sunsilk', 'Lux']);
  const [newCompetitor, setNewCompetitor] = useState('');

  useEffect(() => {
    let alive = true;
    const load = async () => {
      setLoading(true);
      setError(null);
      const allTerms = [...TERMS, ...competitorTerms];
      const res = await fetchInterestOverTime(allTerms, geo);
      if (!alive) return;
      if (!res || !res.series) {
        setError('Unable to load Google Trends data');
      }
      setSeries(res.series || null);
      setLoading(false);
    };
    load();
    return () => { alive = false; };
  }, [geo, competitorTerms]);

  const summary = useMemo(() => (series ? summarizeSeries(series) : []), [series]);
  const mainSummary = useMemo(() => summary.filter((s) => TERMS.includes(s.term)), [summary]);
  const compSummary = useMemo(() => summary.filter((s) => !TERMS.includes(s.term)), [summary]);
  const avg = (arr) => (arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : 0);
  const mainAvg = avg(mainSummary.map((s) => s.recentAvg));
  const compAvg = avg(compSummary.map((s) => s.recentAvg));
  const leader = useMemo(() => {
    const sorted = [...summary].sort((a, b) => b.recentAvg - a.recentAvg);
    return sorted[0] || null;
  }, [summary]);
  const momentumLeaders = useMemo(() => {
    const sorted = [...summary].sort((a, b) => b.delta - a.delta);
    return sorted.slice(0, 3);
  }, [summary]);

  const addCompetitor = () => {
    const term = newCompetitor.trim();
    if (!term) return;
    if ([...TERMS, ...competitorTerms].includes(term)) {
      setNewCompetitor('');
      return;
    }
    setCompetitorTerms((prev) => [...prev, term]);
    setNewCompetitor('');
  };
  const removeCompetitor = (term) => {
    setCompetitorTerms((prev) => prev.filter((t) => t !== term));
  };

  const chartsData = useMemo(() => {
    if (!series) return {};
    const toLine = (arr) => arr.map((p) => ({ label: p.t, value: p.v }));
    return Object.fromEntries(Object.keys(series).map((term) => [term, toLine(series[term]) ]));
  }, [series]);


  return (
    <div className="bg-[#121212] text-white">
      <div className="mb-6">
        <h2 className="text-2xl font-bold">Google Trends Insights (Indonesia)</h2>
        <p className="text-[#b3b3b3] text-sm">Interest over time for Vitalis, Romano, and Sumber Ayu.</p>
      </div>

      {error && (
        <div className="bg-[#2a1f23] text-[#ffb3c1] p-3 rounded-md mb-4 text-sm">{error}</div>
      )}

      {/* Summary cards (main brands) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {mainSummary.map((s) => (
          <div key={s.term} className="bg-[#181818] rounded-lg p-4">
            <div className="text-sm text-[#b3b3b3]">{s.term}</div>
            <div className="text-2xl font-semibold mt-1">Current: {s.last}</div>
            <div className="text-xs text-[#b3b3b3] mt-1">7-day avg: {s.recentAvg} ({s.delta >= 0 ? '+' : ''}{s.delta})</div>
          </div>
        ))}
      </div>

      {/* (Removed gauges to prioritize larger line charts) */}

  {/* Competitor management */}
  <div className="bg-[#181818] rounded-lg p-4 mb-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-semibold">Competitors</h3>
          <div className="flex gap-2">
            <input
              className="bg-black/40 border border-[#333] rounded px-2 py-1 text-sm"
              placeholder="Add competitor term"
              value={newCompetitor}
              onChange={(e) => setNewCompetitor(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') addCompetitor(); }}
            />
            <button className="px-3 py-1 bg-[#1ED760] text-black rounded text-sm" onClick={addCompetitor}>Add</button>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {competitorTerms.map((term) => (
            <span key={term} className="inline-flex items-center gap-2 bg-black/30 border border-[#333] rounded-full px-3 py-1 text-sm">
              {term}
              <button className="text-[#b3b3b3] hover:text-white" onClick={() => removeCompetitor(term)} aria-label={`Remove ${term}`}>×</button>
            </span>
          ))}
        </div>
  </div>

      {/* Combined interest over time (all terms) */}
      <div className="bg-[#181818] rounded-lg p-4 mb-6">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-semibold">Combined Interest Over Time</h3>
          <span className="text-xs text-[#b3b3b3]">Daily</span>
        </div>
        <div className="h-96">
          {series && (
            <MultiLineChart
              xLabel="Date"
              yLabel="Interest (0–100)"
              showLegend
              series={(() => {
                const all = [...TERMS, ...competitorTerms];
                // Color palette with fixed colors for main brands
                const palette = {
                  'Vitalis': '#1ED760',
                  'Romano': '#509BF5',
                  'Sumber Ayu': '#F037A5',
                };
                const fallback = ['#FFC107', '#E91E63', '#8BC34A', '#FF5722', '#9C27B0', '#00BCD4'];
                let fi = 0;
                return all.map((term) => ({
                  name: term,
                  color: palette[term] || fallback[(fi++) % fallback.length],
                  data: (chartsData[term] || []).map(p => ({ label: p.label, value: p.value })),
                }));
              })()}
            />
          )}
        </div>
      </div>

  {/* Interest-over-time charts (per term) */}
  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch mb-6">
        {TERMS.map((term, idx) => (
          <div key={term} className="bg-[#181818] rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-lg font-semibold">{term}: Interest Over Time</h3>
              <span className="text-xs text-[#b3b3b3]">Daily</span>
            </div>
            <div className="h-72">
              <LineChart data={chartsData[term] || []} xLabel="Date" yLabel="Interest (0–100)" color={idx === 0 ? '#1ED760' : idx === 1 ? '#509BF5' : '#F037A5'} />
            </div>
          </div>
        ))}
      </div>

      {/* Relative interest comparison: Main brands */}
      {mainSummary.length > 0 && (
        <div className="bg-[#181818] rounded-lg p-4 mb-6">
          <h3 className="text-lg font-semibold mb-2">Main Brands (7-day average)</h3>
          <div className="h-48">
            <BarChart
              data={mainSummary.map((s) => ({ label: s.term, value: s.recentAvg }))}
              xLabel="Term"
              yLabel="Avg Interest"
              color="#03A9F4"
            />
          </div>
        </div>
      )}

      {/* Competitor comparison */}
      {compSummary.length > 0 && (
        <div className="bg-[#181818] rounded-lg p-4 mb-6">
          <h3 className="text-lg font-semibold mb-2">Competitors (7-day average)</h3>
          <div className="h-48">
            <BarChart
              data={compSummary.map((s) => ({ label: s.term, value: s.recentAvg }))}
              xLabel="Competitor"
              yLabel="Avg Interest"
              color="#E91E63"
            />
          </div>
        </div>
      )}

      {/* Competitive insights */}
      {summary.length > 0 && (
        <div className="bg-[#181818] rounded-lg p-4">
          <h3 className="text-lg font-semibold mb-2">Competitive Insights</h3>
          <ul className="text-sm text-[#b3b3b3] list-disc pl-5 space-y-1">
            <li>
              Leader by interest: <span className="text-white font-semibold">{leader?.term || '—'}</span> (7-day avg {Math.round(leader?.recentAvg || 0)}, delta {leader?.delta >= 0 ? '+' : ''}{Math.round(leader?.delta || 0)})
            </li>
            <li>
              Momentum leaders: {momentumLeaders.map((m, i) => (
                <span key={m.term} className="text-white font-semibold">{i > 0 ? ', ' : ''}{m.term} ({m.delta >= 0 ? '+' : ''}{Math.round(m.delta)})</span>
              ))}
            </li>
            <li>
              Share of interest (main vs competitors): <span className="text-white font-semibold">{Math.round(mainAvg)} vs {Math.round(compAvg)}</span> {mainAvg + compAvg > 0 && (
                <span className="text-white/70">(ratio {((mainAvg / Math.max(compAvg, 1)) || 0).toFixed(2)}x)</span>
              )}
            </li>
          </ul>
        </div>
      )}

      {loading && <div className="text-center text-[#b3b3b3] text-sm mt-4">Loading...</div>}
    </div>
  );
};

export default GoogleTrendsSection;