import React, { useMemo, useState, useRef } from 'react';
import BarChart from './BarChart';
import PieChart from './PieChart';
import LineChart from './LineChart';
import GaugeChart from './GaugeChart';
import { salesReportingData } from '../data/reportingData';
import html2canvas from 'html2canvas';
import PptxGenJS from 'pptxgenjs';

const PresentationTemplates = () => {
  const [activeTab, setActiveTab] = useState('executive'); // 'executive' | 'mix' | 'ops'
  const [selectedType, setSelectedType] = useState('all'); // 'all' | 'npd' | 'pf'
  const channelKeys = ['convenienceStore', 'online', 'supermarket', 'pharmacy', 'department'];
  const [selectedChannels, setSelectedChannels] = useState(new Set(channelKeys));
  const [selectedBrandGroup, setSelectedBrandGroup] = useState(null); // 'Premium' | 'Popular' | 'Other' | null
  const [selectedPeriod, setSelectedPeriod] = useState(null);
  const containerRef = useRef(null);

  const prettyChannel = {
    convenienceStore: 'Convenience Store',
    online: 'Online',
    supermarket: 'Supermarket',
    pharmacy: 'Pharmacy',
    department: 'Department',
  };

  const toggleChannel = (key) => {
    setSelectedChannels((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key); else next.add(key);
      return next;
    });
  };

  const selectAllChannels = () => setSelectedChannels(new Set(channelKeys));
  const clearChannels = () => setSelectedChannels(new Set());

  const kpis = useMemo(() => {
    const base = salesReportingData.allSales[selectedType];
    return {
      total: base.total,
      count: base.count,
      aov: base.avgOrder,
    };
  }, [selectedType]);

  const channelData = useMemo(() => {
    const ca = salesReportingData.channelAnalysis;
    return channelKeys
      .filter((k) => selectedChannels.has(k))
      .map((k) => ({ label: prettyChannel[k], value: ca[k].sales }));
  }, [selectedChannels]);

  const timeComparison = useMemo(() => {
    const t = salesReportingData.timeSales;
    return [
      { label: 'LY Total', value: t.lySales.total },
      { label: 'TY MTD', value: t.tyMtdSales.total },
      { label: 'LY MTD', value: t.lyMtdSales.total },
      { label: 'L3M AVG', value: t.l3mAvgMtdSales.total },
    ];
  }, []);

  const selectedPeriodSales = useMemo(() => {
    if (!selectedPeriod) return null;
    const t = salesReportingData.timeSales;
    switch (selectedPeriod) {
      case 'LY Total':
        return t.lySales.total;
      case 'TY MTD':
        return t.tyMtdSales.total;
      case 'LY MTD':
        return t.lyMtdSales.total;
      case 'L3M AVG':
        return t.l3mAvgMtdSales.total;
      default:
        return null;
    }
  }, [selectedPeriod]);

  const brandShare = useMemo(() => {
    const b = salesReportingData.brandAnalysis;
    return [
      { label: 'Premium', value: b.premium.share },
      { label: 'Popular', value: b.popular.share },
      { label: 'Other', value: b.other.share },
    ];
  }, []);

  const outletBars = useMemo(() => {
    const o = salesReportingData.outletMetrics;
    return [
      { label: 'Registered', value: o.registeredOutlets.all },
      { label: 'Active', value: o.activeOutlets.all },
    ];
  }, []);

  const salesmenBars = useMemo(() => {
    const s = salesReportingData.operationalMetrics.salesman;
    return [
      { label: 'Exclusive', value: s.exc.count },
      { label: 'Mix', value: s.mix.count },
      { label: 'Exc+Mix', value: s.excMix.count },
    ];
  }, []);

  const onChannelBarClick = (item) => {
    // Toggle channel by its pretty label
    const key = Object.keys(prettyChannel).find((k) => prettyChannel[k] === item.label);
    if (key) toggleChannel(key);
  };

  const onBrandSliceClick = (item) => {
    setSelectedBrandGroup((prev) => (prev === item.label ? null : item.label));
  };

  const exportSnapshot = () => {
    const snapshot = {
      createdAt: new Date().toISOString(),
      activeTab,
      filters: {
        selectedType,
        selectedChannels: Array.from(selectedChannels),
        selectedBrandGroup,
        selectedPeriod,
      },
      data: {
        kpis,
        channelData,
        timeComparison,
        brandShare,
        outletBars,
        salesmenBars,
      },
    };
    const blob = new Blob([JSON.stringify(snapshot, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `presentation-snapshot-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportPNG = async () => {
    try {
      const node = containerRef.current;
      if (!node) return;
      window.scrollTo(0, 0);
      const canvas = await html2canvas(node, {
        backgroundColor: '#121212',
        scale: Math.min(2, window.devicePixelRatio || 1),
        useCORS: true,
        logging: false,
      });
      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = dataUrl;
      link.download = `presentation-${new Date().toISOString().split('T')[0]}.png`;
      link.click();
    } catch (e) {
      console.error('Export PNG failed', e);
      alert('Failed to export PNG. Please try again.');
    }
  };

  const exportPPTX = async () => {
    try {
      const node = containerRef.current;
      if (!node) return;
      window.scrollTo(0, 0);
      const canvas = await html2canvas(node, {
        backgroundColor: '#121212',
        scale: Math.min(2, window.devicePixelRatio || 1),
        useCORS: true,
        logging: false,
      });
      const dataUrl = canvas.toDataURL('image/png');

      const pptx = new PptxGenJS();
      pptx.layout = 'LAYOUT_16x9';
      const slide = pptx.addSlide();

      const slideW = 13.33; // inches
      const slideH = 7.5;   // inches

      // Fit image to slide while preserving aspect ratio
      const imgWpx = canvas.width;
      const imgHpx = canvas.height;
      const imgRatio = imgWpx / imgHpx;
      const slideRatio = slideW / slideH;
      let w = slideW;
      let h = slideH;
      if (imgRatio >= slideRatio) {
        w = slideW;
        h = w / imgRatio;
      } else {
        h = slideH;
        w = h * imgRatio;
      }
      const x = (slideW - w) / 2;
      const y = (slideH - h) / 2;

      slide.addImage({ data: dataUrl, x, y, w, h });

      // Optional header text with filters/context
      const title = `Presentation Templates — ${activeTab}`;
      slide.addText(title, { x: 0.5, y: 0.3, fontSize: 16, color: '363636' });

      await pptx.writeFile({ fileName: `presentation-${new Date().toISOString().split('T')[0]}.pptx` });
    } catch (e) {
      console.error('Export PPTX failed', e);
      alert('Failed to export PPTX. Please try again.');
    }
  };

  return (
    <div ref={containerRef} className="bg-[#121212] text-white">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white">Presentation Templates</h2>
        <p className="text-[#b3b3b3] text-sm">Interactive, customer-ready pages with slicers and visuals.</p>
      </div>

      {/* Slicers */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-[#181818] rounded-lg p-4">
          <div className="text-sm text-[#b3b3b3] mb-2">Type</div>
          <div className="flex items-center space-x-2">
            {['all', 'npd', 'pf'].map((t) => (
              <button
                key={t}
                onClick={() => setSelectedType(t)}
                className={`px-3 py-2 rounded-full text-xs ${selectedType === t ? 'bg-[#E91E63] text-white' : 'bg-[#242424] text-[#b3b3b3]'}`}
              >
                {t.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
        <div className="bg-[#181818] rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-[#b3b3b3]">Channels</div>
            <div className="space-x-2">
              <button onClick={selectAllChannels} className="text-xs px-2 py-1 rounded bg-[#242424] hover:bg-[#2a2a2a]">Select All</button>
              <button onClick={clearChannels} className="text-xs px-2 py-1 rounded bg-[#242424] hover:bg-[#2a2a2a]">Clear</button>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {channelKeys.map((k) => (
              <button
                key={k}
                onClick={() => toggleChannel(k)}
                className={`px-3 py-1 rounded-full text-xs ${selectedChannels.has(k) ? 'bg-[#509BF5] text-white' : 'bg-[#242424] text-[#b3b3b3]'}`}
              >
                {prettyChannel[k]}
              </button>
            ))}
          </div>
        </div>
        <div className="bg-[#181818] rounded-lg p-4">
          <div className="text-sm text-[#b3b3b3] mb-2">Brand Group</div>
          <div className="flex items-center space-x-2">
            {['Premium', 'Popular', 'Other'].map((g) => (
              <button
                key={g}
                onClick={() => setSelectedBrandGroup((prev) => (prev === g ? null : g))}
                className={`px-3 py-2 rounded-full text-xs ${selectedBrandGroup === g ? 'bg-[#1DB954] text-white' : 'bg-[#242424] text-[#b3b3b3]'}`}
              >
                {g}
              </button>
            ))}
            <button onClick={() => setSelectedBrandGroup(null)} className="px-3 py-2 rounded-full text-xs bg-[#242424] text-[#b3b3b3]">Reset</button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-[#181818] rounded-lg p-2 mb-6 flex items-center space-x-2">
        {[
          { key: 'executive', label: 'Executive Summary' },
          { key: 'mix', label: 'Channel & Brand Mix' },
          { key: 'ops', label: 'Operational Efficiency' },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-3 py-2 rounded-full text-xs ${activeTab === tab.key ? 'bg-[#E91E63] text-white' : 'text-[#b3b3b3]'}`}
          >
            {tab.label}
          </button>
        ))}
        <div className="flex-1" />
        <button onClick={exportSnapshot} className="text-xs px-3 py-2 rounded bg-[#242424] hover:bg-[#2a2a2a]">Export JSON</button>
        <button onClick={exportPNG} className="text-xs px-3 py-2 rounded bg-[#242424] hover:bg-[#2a2a2a]">Export PNG</button>
        <button onClick={exportPPTX} className="text-xs px-3 py-2 rounded bg-[#242424] hover:bg-[#2a2a2a]">Export PPTX</button>
      </div>

      {/* Content */}
      {activeTab === 'executive' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* KPI cards */}
          <div className="md:col-span-12 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-[#181818] rounded-lg p-4">
              <div className="text-[#b3b3b3] text-xs">Total Sales ({selectedType.toUpperCase()} • {selectedPeriod || 'All Periods'})</div>
              <div className="text-2xl font-bold">Rp {(selectedPeriodSales ?? kpis.total).toLocaleString('id-ID')}</div>
            </div>
            <div className="bg-[#181818] rounded-lg p-4">
              <div className="text-[#b3b3b3] text-xs">Transactions</div>
              <div className="text-2xl font-bold">{kpis.count.toLocaleString('id-ID')}</div>
            </div>
            <div className="bg-[#181818] rounded-lg p-4">
              <div className="text-[#b3b3b3] text-xs">Avg Order</div>
              <div className="text-2xl font-bold">Rp {kpis.aov.toLocaleString('id-ID')}</div>
            </div>
          </div>

          {/* Sales by Channel */}
          <div className="md:col-span-6 bg-[#181818] rounded-lg p-4">
            <div className="text-sm font-semibold mb-2">Sales by Channel</div>
            <div className="h-64">
              <BarChart
                data={channelData}
                xLabel="Channel"
                yLabel="Sales"
                color="#509BF5"
                horizontal
                onBarClick={onChannelBarClick}
              />
            </div>
            <div className="text-xs text-[#b3b3b3] mt-2">Tip: click bars to include/exclude channels.</div>
          </div>

          {/* Time Comparison */}
          <div className="md:col-span-6 bg-[#181818] rounded-lg p-4">
            <div className="text-sm font-semibold mb-2">Time Comparison</div>
            <div className="h-64">
              <LineChart data={timeComparison} xLabel="Period" yLabel="Sales" color="#1DB954" onPointClick={(item) => setSelectedPeriod(item.label)} />
            </div>
            <div className="mt-3 flex items-center justify-between text-xs">
              <div className="text-[#b3b3b3]">Selected: {selectedPeriod || 'None'}</div>
              {selectedPeriodSales !== null && (
                <div className="text-white">Value: Rp {selectedPeriodSales.toLocaleString('id-ID')}</div>
              )}
              <button onClick={() => setSelectedPeriod(null)} className="ml-2 px-2 py-1 rounded bg-[#242424] hover:bg-[#2a2a2a]">Clear</button>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'mix' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-7 bg-[#181818] rounded-lg p-4">
            <div className="text-sm font-semibold mb-2">Sales by Channel</div>
            <div className="h-72">
              <BarChart
                data={channelData}
                xLabel="Channel"
                yLabel="Sales"
                color="#03A9F4"
                horizontal
                onBarClick={onChannelBarClick}
              />
            </div>
          </div>
          <div className="md:col-span-5 bg-[#181818] rounded-lg p-4">
            <div className="text-sm font-semibold mb-2">Brand Share</div>
            <div className="h-72">
              <PieChart data={brandShare} onSliceClick={onBrandSliceClick} />
            </div>
            <div className="text-xs text-[#b3b3b3] mt-2">Selected: {selectedBrandGroup ?? 'All Groups'}</div>
          </div>
        </div>
      )}

      {activeTab === 'ops' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-4 bg-[#181818] rounded-lg p-4">
            <div className="text-sm font-semibold mb-2">Target Achievement</div>
            <div className="h-64">
              <GaugeChart
                value={salesReportingData.targetTm.percentage}
                min={0}
                max={120}
                label="Achievement (%)"
                color="#E91E63"
                trackColor="rgba(255,255,255,0.1)"
                variant="needle"
                showEndLabels
              />
            </div>
          </div>
          <div className="md:col-span-4 bg-[#181818] rounded-lg p-4">
            <div className="text-sm font-semibold mb-2">Outlets</div>
            <div className="h-64">
              <BarChart data={outletBars} xLabel="Metric" yLabel="Outlets" color="#FF9800" horizontal />
            </div>
          </div>
          <div className="md:col-span-4 bg-[#181818] rounded-lg p-4">
            <div className="text-sm font-semibold mb-2">Salesmen Count</div>
            <div className="h-64">
              <BarChart data={salesmenBars} xLabel="Type" yLabel="Salesmen" color="#03A9F4" horizontal />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PresentationTemplates;