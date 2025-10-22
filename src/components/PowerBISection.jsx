import React, { useMemo, useState } from 'react';
import { salesReportingData } from '../data/reportingData';
import BarChart from './BarChart';
import LineChart from './LineChart';
import PieChart from './PieChart';

export default function PowerBISection() {
  const [selectedType, setSelectedType] = useState('all'); // 'all' | 'npd' | 'pf'
  const [selectedChannels, setSelectedChannels] = useState(Object.keys(salesReportingData.channelAnalysis));
  const [selectedPeriod, setSelectedPeriod] = useState('TY MTD'); // 'LY Total' | 'TY MTD' | 'LY MTD' | 'L3M AVG'

  const typeOptions = [
    { key: 'all', label: 'All' },
    { key: 'npd', label: 'NPD' },
    { key: 'pf', label: 'PF' },
  ];

  const periodOptions = ['LY Total', 'TY MTD', 'LY MTD', 'L3M AVG'];

  const toggleChannel = (key) => {
    setSelectedChannels((prev) => {
      const has = prev.includes(key);
      if (has) return prev.filter((x) => x !== key);
      return [...prev, key];
    });
  };

  const resetFilters = () => {
    setSelectedType('all');
    setSelectedChannels(Object.keys(salesReportingData.channelAnalysis));
    setSelectedPeriod('TY MTD');
  };

  const kpi = useMemo(() => {
    const data = salesReportingData.allSales[selectedType];
    return {
      total: data.total,
      count: data.count,
      avgOrder: data.avgOrder,
    };
  }, [selectedType]);

  const channelData = useMemo(() => {
    const entries = Object.entries(salesReportingData.channelAnalysis)
      .filter(([key]) => selectedChannels.includes(key));
    return entries.map(([key, val]) => ({ label: key, value: Math.round(val.sales) }));
  }, [selectedChannels]);

  const lineData = useMemo(() => {
    const t = salesReportingData.timeSales;
    const mapPeriod = {
      'LY Total': t.lySales.total,
      'TY MTD': t.tyMtdSales.total,
      'LY MTD': t.lyMtdSales.total,
      'L3M AVG': t.l3mAvgMtdSales.total,
    };
    // For a Power BI-like feel, show the comparison baseline series
    return [
      { label: 'LY', value: Math.round(t.lySales.total / 1000) },
      { label: 'TY MTD', value: Math.round(t.tyMtdSales.total / 1000) },
      { label: 'LY MTD', value: Math.round(t.lyMtdSales.total / 1000) },
      { label: 'L3M AVG', value: Math.round(t.l3mAvgMtdSales.total / 1000) },
    ];
  }, []);

  const pieData = useMemo(() => {
    const b = salesReportingData.brandAnalysis;
    return [
      { label: 'Premium', value: b.premium.share },
      { label: 'Popular', value: b.popular.share },
      { label: 'Other', value: b.other.share },
    ];
  }, []);

  const exportSnapshot = () => {
    const payload = {
      filters: {
        type: selectedType,
        channels: selectedChannels,
        period: selectedPeriod,
      },
      kpi,
      charts: {
        channels: channelData,
        time: lineData,
        brandShare: pieData,
      },
      generatedAt: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bi-explorer-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-[#1c1c1c] rounded-xl p-6 shadow-lg">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-2xl font-bold text-white">BI Explorer (Power BI‑style)</h2>
          <p className="text-[#b3b3b3] text-sm">Interactive filters with dynamic visuals for quick analysis.</p>
        </div>
        <div className="flex gap-2">
          <button onClick={resetFilters} className="px-3 py-1 rounded-lg text-xs bg-[#282828] text-[#b3b3b3] hover:bg-[#333]">Reset Filters</button>
          <button onClick={exportSnapshot} className="px-3 py-1 rounded-lg text-xs bg-[#E91E63] text-white hover:bg-[#C2185B]">Export Snapshot</button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-6">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs text-[#b3b3b3]">Type:</span>
          {typeOptions.map((opt) => (
            <button
              key={opt.key}
              onClick={() => setSelectedType(opt.key)}
              className={`px-3 py-1 rounded-full text-xs ${selectedType === opt.key ? 'bg-[#E91E63] text-white' : 'bg-[#282828] text-[#b3b3b3] hover:bg-[#333]'}`}
            >{opt.label}</button>
          ))}
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs text-[#b3b3b3]">Channels:</span>
          {Object.keys(salesReportingData.channelAnalysis).map((key) => (
            <button
              key={key}
              onClick={() => toggleChannel(key)}
              className={`px-3 py-1 rounded-full text-xs ${selectedChannels.includes(key) ? 'bg-[#1ED760] text-black' : 'bg-[#282828] text-[#b3b3b3] hover:bg-[#333]'}`}
            >{key}</button>
          ))}
          <button
            onClick={() => setSelectedChannels(Object.keys(salesReportingData.channelAnalysis))}
            className="px-3 py-1 rounded-full text-xs bg-[#282828] text-[#b3b3b3] hover:bg-[#333]"
          >Select All</button>
          <button
            onClick={() => setSelectedChannels([])}
            className="px-3 py-1 rounded-full text-xs bg-[#282828] text-[#b3b3b3] hover:bg-[#333]"
          >Clear</button>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs text-[#b3b3b3]">Period:</span>
          {periodOptions.map((p) => (
            <button
              key={p}
              onClick={() => setSelectedPeriod(p)}
              className={`px-3 py-1 rounded-full text-xs ${selectedPeriod === p ? 'bg-[#E91E63] text-white' : 'bg-[#282828] text-[#b3b3b3] hover:bg-[#333]'}`}
            >{p}</button>
          ))}
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-[#181818] rounded-lg p-4">
          <p className="text-[#b3b3b3] text-sm">Total Sales</p>
          <p className="text-white text-2xl font-bold">Rp {kpi.total.toLocaleString('id-ID')}</p>
        </div>
        <div className="bg-[#181818] rounded-lg p-4">
          <p className="text-[#b3b3b3] text-sm">Transactions</p>
          <p className="text-white text-2xl font-bold">{kpi.count.toLocaleString('id-ID')}</p>
        </div>
        <div className="bg-[#181818] rounded-lg p-4">
          <p className="text-[#b3b3b3] text-sm">Avg Order Value</p>
          <p className="text-white text-2xl font-bold">Rp {kpi.avgOrder.toLocaleString('id-ID')}</p>
        </div>
      </div>

      {/* Visuals */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-[#181818] rounded-lg p-4">
          <h3 className="text-lg font-semibold mb-2">Sales by Channel</h3>
          <div className="h-56">
            <BarChart
              data={channelData}
              xLabel="Channel"
              yLabel="Sales (Rp)"
              color="#03A9F4"
              horizontal
            />
          </div>
        </div>
        <div className="bg-[#181818] rounded-lg p-4">
          <h3 className="text-lg font-semibold mb-2">Time Comparison</h3>
          <div className="h-56">
            <LineChart
              data={lineData}
              xLabel="Period"
              yLabel="Sales (Thousand Rp)"
            />
          </div>
        </div>
        <div className="bg-[#181818] rounded-lg p-4">
          <h3 className="text-lg font-semibold mb-2">Brand Share</h3>
          <div className="h-56">
            <PieChart data={pieData} />
          </div>
        </div>
        <div className="bg-[#181818] rounded-lg p-4">
          <h3 className="text-lg font-semibold mb-2">Notes</h3>
          <p className="text-[#b3b3b3] text-sm">Filters above behave like Power BI slicers: toggling Type/Channels updates the visuals. Period selection highlights comparison context for time series.</p>
        </div>
      </div>
    </div>
  );
}