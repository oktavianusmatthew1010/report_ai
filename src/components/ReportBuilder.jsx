import React, { useEffect, useRef, useState } from 'react';
import BarChart from './BarChart';
import PieChart from './PieChart';
import LineChart from './LineChart';
import GaugeChart from './GaugeChart';

// Simple drag-and-drop builder (dummy) to compose a report/dashboard layout
// Palette items can be dragged to the canvas to add preview blocks
const ReportBuilder = () => {
  const [mode, setMode] = useState('report'); // 'report' | 'dashboard'
  const [layout, setLayout] = useState([]); // placed blocks
  const [selectedId, setSelectedId] = useState(null);
  const [showExport, setShowExport] = useState(false);
  const dragOverIdRef = useRef(null);

  const palette = [
    { key: 'bar', type: 'chart', chartType: 'bar', label: 'Bar Chart' },
    { key: 'line', type: 'chart', chartType: 'line', label: 'Line Chart' },
    { key: 'pie', type: 'chart', chartType: 'pie', label: 'Pie Chart' },
    { key: 'gauge', type: 'chart', chartType: 'gauge', label: 'Gauge Chart' },
    { key: 'kpi', type: 'kpi', chartType: null, label: 'KPI Card' },
  ];

  // Sample dummy data for previews
  const sampleBarData = [
    { label: 'A', value: 12 },
    { label: 'B', value: 19 },
    { label: 'C', value: 7 },
    { label: 'D', value: 14 },
  ];
  const sampleLineData = [
    { label: 'W1', value: 10 },
    { label: 'W2', value: 15 },
    { label: 'W3', value: 12 },
    { label: 'W4', value: 18 },
  ];
  const samplePieData = [
    { label: 'X', value: 30 },
    { label: 'Y', value: 20 },
    { label: 'Z', value: 50 },
  ];

  const handleDragStart = (e, item) => {
    e.dataTransfer.setData('application/json', JSON.stringify(item));
    e.dataTransfer.effectAllowed = 'copy';
  };

  const handleCanvasDrop = (e) => {
    e.preventDefault();
    const paletteJson = e.dataTransfer.getData('application/json');
    const movingId = e.dataTransfer.getData('text/block-id');
    if (movingId) {
      // Dropping a canvas block onto canvas outer area moves it to the end
      setLayout((prev) => {
        const idx = prev.findIndex((b) => b.id === movingId);
        if (idx === -1) return prev;
        const next = [...prev];
        const [moved] = next.splice(idx, 1);
        next.push(moved);
        return next;
      });
      return;
    }
    if (!paletteJson) return;
    const item = JSON.parse(paletteJson);
    const defaults = (() => {
      if (item.type === 'chart') {
        switch (item.chartType) {
          case 'bar':
            return { options: { color: '#1DB954', horizontal: false } };
          case 'line':
            return { options: { color: '#509BF5' } };
          case 'pie':
            return { options: {} };
          case 'gauge':
            return { options: { value: 72, min: 0, max: 100, color: '#E91E63', variant: 'needle', showEndLabels: true, minLabel: '0%', maxLabel: '100%' } };
          default:
            return { options: {} };
        }
      }
      if (item.type === 'kpi') {
        return { options: { value: 123456, delta: 8.2 } };
      }
      return { options: {} };
    })();
    const newItem = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      type: item.type,
      chartType: item.chartType || null,
      label: item.label,
      size: 'md',
      dataSource: 'dummyA',
      ...defaults,
    };
    setLayout((prev) => [...prev, newItem]);
  };

  const handleCanvasDragOver = (e) => {
    e.preventDefault();
  };

  const removeItem = (id) => {
    setLayout((prev) => prev.filter((it) => it.id !== id));
    if (selectedId === id) setSelectedId(null);
  };

  // drag-resize handles
  const resizingIdRef = useRef(null);
  const resizeStartXRef = useRef(0);
  const startResize = (id, e) => {
    resizeStartXRef.current = e.clientX;
    resizingIdRef.current = id;
    const onMove = (ev) => {
      const dx = ev.clientX - resizeStartXRef.current;
      const newSize = dx < -60 ? 'sm' : dx > 60 ? 'lg' : 'md';
      setLayout((prev) => prev.map((b) => (b.id === id ? { ...b, size: newSize } : b)));
    };
    const onUp = () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
      resizingIdRef.current = null;
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
  };

  const clearLayout = () => {
    setLayout([]);
    setSelectedId(null);
  };

  const exportLayout = () => {
    setShowExport(true);
  };

  const closeExport = () => setShowExport(false);

  // localStorage persistence
  useEffect(() => {
    try {
      const saved = localStorage.getItem('reportBuilderLayout');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && Array.isArray(parsed.layout)) {
          setLayout(parsed.layout);
          if (parsed.mode) setMode(parsed.mode);
        }
      }
    } catch (err) {
      // ignore
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('reportBuilderLayout', JSON.stringify({ mode, layout }));
    } catch (err) {
      // ignore
    }
  }, [mode, layout]);

  const sampleSets = {
    bar: {
      dummyA: [
        { label: 'A', value: 12 },
        { label: 'B', value: 19 },
        { label: 'C', value: 7 },
        { label: 'D', value: 14 },
      ],
      dummyB: [
        { label: 'A', value: 4 },
        { label: 'B', value: 8 },
        { label: 'C', value: 16 },
        { label: 'D', value: 6 },
      ],
      dummyC: [
        { label: 'North', value: 10 },
        { label: 'South', value: 20 },
        { label: 'East', value: 15 },
        { label: 'West', value: 25 },
      ],
    },
    line: {
      dummyA: [
        { label: 'W1', value: 10 },
        { label: 'W2', value: 15 },
        { label: 'W3', value: 12 },
        { label: 'W4', value: 18 },
      ],
      dummyB: [
        { label: 'Q1', value: 20 },
        { label: 'Q2', value: 25 },
        { label: 'Q3', value: 22 },
        { label: 'Q4', value: 28 },
      ],
      dummyC: [
        { label: 'M1', value: 8 },
        { label: 'M2', value: 12 },
        { label: 'M3', value: 9 },
        { label: 'M4', value: 13 },
      ],
    },
    pie: {
      dummyA: [
        { label: 'X', value: 30 },
        { label: 'Y', value: 20 },
        { label: 'Z', value: 50 },
      ],
      dummyB: [
        { label: 'Alpha', value: 40 },
        { label: 'Beta', value: 35 },
        { label: 'Gamma', value: 25 },
      ],
      dummyC: [
        { label: 'Cat', value: 25 },
        { label: 'Dog', value: 15 },
        { label: 'Bird', value: 60 },
      ],
    },
  };

  const getSampleDataForBlock = (block) => {
    if (block.type === 'chart') {
      const key = block.chartType;
      const ds = block.dataSource || 'dummyA';
      const set = sampleSets[key]?.[ds];
      if (set) return set;
    }
    // fallback
    return sampleSets.bar.dummyA;
  };

  const renderPreview = (block) => {
    if (block.type === 'kpi') {
      return (
        <div className="flex flex-col items-start">
          <div className="text-[#b3b3b3] text-xs">KPI Card</div>
          <div className="text-2xl font-bold text-white mt-1">{block?.options?.value ?? 123456}</div>
          <div className="text-xs text-green-400 mt-1">+{block?.options?.delta ?? 8.2}% vs last month</div>
        </div>
      );
    }
    if (block.type === 'chart') {
      const heightClass = block.size === 'lg' ? 'h-64' : block.size === 'md' ? 'h-48' : 'h-40';
      return (
        <div className={heightClass}>
          {block.chartType === 'bar' && (
            <BarChart data={getSampleDataForBlock(block)} xLabel="Category" yLabel="Value" color={block?.options?.color ?? '#1DB954'} horizontal={block?.options?.horizontal ?? false} />
          )}
          {block.chartType === 'line' && (
            <LineChart data={getSampleDataForBlock(block)} xLabel="Period" yLabel="Value" color={block?.options?.color ?? '#509BF5'} />
          )}
          {block.chartType === 'pie' && <PieChart data={getSampleDataForBlock(block)} />}
          {block.chartType === 'gauge' && (
            <GaugeChart
              value={block?.options?.value ?? 72}
              min={block?.options?.min ?? 0}
              max={block?.options?.max ?? 100}
              label="Achievement (%)"
              color={block?.options?.color ?? '#E91E63'}
              variant={block?.options?.variant ?? 'needle'}
              showEndLabels={block?.options?.showEndLabels ?? true}
              minLabel={block?.options?.minLabel}
              maxLabel={block?.options?.maxLabel}
            />
          )}
        </div>
      );
    }
    return null;
  };

  const selected = layout.find((it) => it.id === selectedId) || null;

  return (
    <div className="bg-[#121212] text-white">
      {/* Builder header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <span className="text-sm text-[#b3b3b3]">Build Mode:</span>
          <div className="bg-[#1f1f1f] rounded-full p-1 flex space-x-1">
            <button
              onClick={() => setMode('report')}
              className={`px-3 py-1 rounded-full text-xs ${mode === 'report' ? 'bg-[#E91E63] text-white' : 'text-[#b3b3b3]'}`}
            >
              Report
            </button>
            <button
              onClick={() => setMode('dashboard')}
              className={`px-3 py-1 rounded-full text-xs ${mode === 'dashboard' ? 'bg-[#E91E63] text-white' : 'text-[#b3b3b3]'}`}
            >
              Dashboard
            </button>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <button onClick={exportLayout} className="px-3 py-2 rounded-lg bg-[#282828] hover:bg-[#333] text-sm">Export JSON</button>
          <button onClick={clearLayout} className="px-3 py-2 rounded-lg bg-[#282828] hover:bg-[#333] text-sm">Clear Canvas</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        {/* Palette */}
        <aside className="md:col-span-3 bg-[#181818] rounded-lg p-4">
          <h3 className="text-lg font-semibold mb-3">Components</h3>
          <p className="text-xs text-[#b3b3b3] mb-4">Drag items into the canvas to add.</p>
          <div className="grid grid-cols-2 gap-3">
            {palette.map((item) => (
              <div
                key={item.key}
                draggable
                onDragStart={(e) => handleDragStart(e, item)}
                className="cursor-grab active:cursor-grabbing bg-[#242424] hover:bg-[#2a2a2a] rounded-lg p-3 text-sm text-center"
              >
                {item.label}
              </div>
            ))}
          </div>
          <div className="mt-6">
            <h4 className="text-sm font-semibold mb-2">Templates</h4>
            <div className="space-y-2">
              <button
                className="w-full px-3 py-2 rounded-lg bg-[#242424] hover:bg-[#2a2a2a] text-sm text-left"
                onClick={() => {
                  // Quick add 2 charts + 1 KPI
                  setLayout((prev) => [
                    ...prev,
                    { id: `${Date.now()}-bar`, type: 'chart', chartType: 'bar', label: 'Bar Chart' },
                    { id: `${Date.now()}-line`, type: 'chart', chartType: 'line', label: 'Line Chart' },
                    { id: `${Date.now()}-kpi`, type: 'kpi', chartType: null, label: 'KPI Card' },
                  ]);
                }}
              >
                Quick: 2 Charts + KPI
              </button>
              <button
                className="w-full px-3 py-2 rounded-lg bg-[#242424] hover:bg-[#2a2a2a] text-sm text-left"
                onClick={() => {
                  // Quick add pie + gauge
                  setLayout((prev) => [
                    ...prev,
                    { id: `${Date.now()}-pie`, type: 'chart', chartType: 'pie', label: 'Pie Chart' },
                    { id: `${Date.now()}-gauge`, type: 'chart', chartType: 'gauge', label: 'Gauge Chart' },
                  ]);
                }}
              >
                Quick: Pie + Gauge
              </button>
            </div>
          </div>
        </aside>

        {/* Canvas */}
        <section
          className="md:col-span-6 bg-[#181818] rounded-lg p-4 min-h-[380px] border border-[#2a2a2a]"
          onDrop={handleCanvasDrop}
          onDragOver={handleCanvasDragOver}
        >
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold">Canvas</h3>
            <span className="text-xs text-[#b3b3b3]">Drag here to add blocks</span>
          </div>

          {layout.length === 0 ? (
            <div className="h-[320px] border-2 border-dashed border-[#2a2a2a] rounded-lg flex items-center justify-center text-[#b3b3b3]">
              Drop components from the left palette
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {layout.map((block, idx) => (
                <div
                  key={block.id}
                  onDragOver={(e) => {
                    e.preventDefault();
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    const sourceId = e.dataTransfer.getData('text/block-id');
                    if (!sourceId || sourceId === block.id) return;
                    setLayout((prev) => {
                      const fromIdx = prev.findIndex((b) => b.id === sourceId);
                      if (fromIdx === -1) return prev;
                      const next = [...prev];
                      const [moved] = next.splice(fromIdx, 1);
                      const toIdx = next.findIndex((b) => b.id === block.id);
                      next.splice(toIdx, 0, moved);
                      return next;
                    });
                  }}
                  className={`bg-[#202020] rounded-lg p-3 border ${selectedId === block.id ? 'border-[#E91E63]' : 'border-[#2a2a2a]'} hover:border-[#E91E63] transition ${block.size === 'lg' ? 'sm:col-span-2 lg:col-span-3' : block.size === 'md' ? 'sm:col-span-2 lg:col-span-2' : 'col-span-1'}`}
                  onClick={() => setSelectedId(block.id)}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <div
                        className="cursor-grab active:cursor-grabbing px-2 py-1 rounded bg-[#2a2a2a] text-xs"
                        draggable
                        onDragStart={(e) => {
                          e.stopPropagation();
                          e.dataTransfer.setData('text/block-id', block.id);
                          e.dataTransfer.effectAllowed = 'move';
                        }}
                        title="Drag to reorder"
                      >
                        ≡
                      </div>
                      <div className="text-sm text-[#b3b3b3]">{block.label}</div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => removeItem(block.id)}
                        className="text-xs px-2 py-1 rounded bg-[#2a2a2a] hover:bg-[#333]"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                  {renderPreview(block)}
                  <div className="flex items-center justify-end mt-2">
                    <button
                      onMouseDown={(e) => startResize(block.id, e)}
                      title="Drag to resize"
                      className="text-xs px-2 py-1 rounded bg-[#2a2a2a] hover:bg-[#333] cursor-ew-resize"
                    >
                      Resize
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Inspector */}
        <aside className="md:col-span-3 bg-[#181818] rounded-lg p-4">
          <h3 className="text-lg font-semibold mb-3">Inspector</h3>
          {!selected ? (
            <div className="text-[#b3b3b3] text-sm">Select a block on the canvas to view details.</div>
          ) : (
            <div className="space-y-3 text-sm">
              <div className="text-[#b3b3b3]">Type: <span className="text-white">{selected.type}</span></div>
              <div>
                <label className="block text-[#b3b3b3] mb-1">Label</label>
                <input
                  className="w-full px-2 py-1 rounded bg-[#202020] border border-[#2a2a2a]"
                  value={selected.label}
                  onChange={(e) => {
                    const val = e.target.value;
                    setLayout((prev) => prev.map((b) => (b.id === selected.id ? { ...b, label: val } : b)));
                  }}
                />
              </div>
              <div>
                <label className="block text-[#b3b3b3] mb-1">Size</label>
                <select
                  className="w-full px-2 py-1 rounded bg-[#202020] border border-[#2a2a2a]"
                  value={selected.size || 'md'}
                  onChange={(e) => {
                    const val = e.target.value;
                    setLayout((prev) => prev.map((b) => (b.id === selected.id ? { ...b, size: val } : b)));
                  }}
                >
                  <option value="sm">Small</option>
                  <option value="md">Medium</option>
                  <option value="lg">Large</option>
                </select>
              </div>
              <div>
                <label className="block text-[#b3b3b3] mb-1">Data Source</label>
                <select
                  className="w-full px-2 py-1 rounded bg-[#202020] border border-[#2a2a2a]"
                  value={selected.dataSource || 'dummyA'}
                  onChange={(e) => {
                    const val = e.target.value;
                    setLayout((prev) => prev.map((b) => (b.id === selected.id ? { ...b, dataSource: val } : b)));
                  }}
                >
                  <option value="dummyA">Dummy A</option>
                  <option value="dummyB">Dummy B</option>
                  <option value="dummyC">Dummy C</option>
                </select>
              </div>
              {selected.type === 'chart' && selected.chartType === 'bar' && (
                <div className="space-y-2">
                  <div>
                    <label className="block text-[#b3b3b3] mb-1">Bar Color</label>
                    <input
                      type="color"
                      value={selected.options?.color ?? '#1DB954'}
                      onChange={(e) => {
                        const color = e.target.value;
                        setLayout((prev) => prev.map((b) => (b.id === selected.id ? { ...b, options: { ...b.options, color } } : b)));
                      }}
                    />
                  </div>
                  <label className="inline-flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={selected.options?.horizontal ?? false}
                      onChange={(e) => {
                        const horizontal = e.target.checked;
                        setLayout((prev) => prev.map((b) => (b.id === selected.id ? { ...b, options: { ...b.options, horizontal } } : b)));
                      }}
                    />
                    <span>Horizontal Bars</span>
                  </label>
                </div>
              )}
              {selected.type === 'chart' && selected.chartType === 'line' && (
                <div>
                  <label className="block text-[#b3b3b3] mb-1">Line Color</label>
                  <input
                    type="color"
                    value={selected.options?.color ?? '#509BF5'}
                    onChange={(e) => {
                      const color = e.target.value;
                      setLayout((prev) => prev.map((b) => (b.id === selected.id ? { ...b, options: { ...b.options, color } } : b)));
                    }}
                  />
                </div>
              )}
          {selected.type === 'chart' && selected.chartType === 'gauge' && (
            <div className="space-y-2">
              <label className="block text-[#b3b3b3] mb-1">Gauge Value</label>
              <input
                type="range"
                min={selected.options?.min ?? 0}
                max={selected.options?.max ?? 100}
                value={selected.options?.value ?? 72}
                onChange={(e) => {
                  const value = Number(e.target.value);
                  setLayout((prev) => prev.map((b) => (b.id === selected.id ? { ...b, options: { ...b.options, value } } : b)));
                }}
              />
              <div>
                <label className="block text-[#b3b3b3] mb-1">Gauge Color</label>
                <input
                  type="color"
                  value={selected.options?.color ?? '#E91E63'}
                  onChange={(e) => {
                    const color = e.target.value;
                    setLayout((prev) => prev.map((b) => (b.id === selected.id ? { ...b, options: { ...b.options, color } } : b)));
                  }}
                />
              </div>
              <div className="pt-2">
                <label className="inline-flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={selected.options?.showEndLabels ?? true}
                    onChange={(e) => {
                      const showEndLabels = e.target.checked;
                      setLayout((prev) => prev.map((b) => (b.id === selected.id ? { ...b, options: { ...b.options, showEndLabels } } : b)));
                    }}
                  />
                  <span>Show Min/Max Labels</span>
                </label>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[#b3b3b3] mb-1">Min Label</label>
                  <input
                    className="w-full px-2 py-1 rounded bg-[#202020] border border-[#2a2a2a]"
                    value={selected.options?.minLabel ?? ''}
                    placeholder="e.g., $0"
                    onChange={(e) => {
                      const minLabel = e.target.value;
                      setLayout((prev) => prev.map((b) => (b.id === selected.id ? { ...b, options: { ...b.options, minLabel } } : b)));
                    }}
                  />
                </div>
                <div>
                  <label className="block text-[#b3b3b3] mb-1">Max Label</label>
                  <input
                    className="w-full px-2 py-1 rounded bg-[#202020] border border-[#2a2a2a]"
                    value={selected.options?.maxLabel ?? ''}
                    placeholder="e.g., $500k"
                    onChange={(e) => {
                      const maxLabel = e.target.value;
                      setLayout((prev) => prev.map((b) => (b.id === selected.id ? { ...b, options: { ...b.options, maxLabel } } : b)));
                    }}
                  />
                </div>
              </div>
            </div>
          )}
              {selected.type === 'kpi' && (
                <div className="space-y-2">
                  <div>
                    <label className="block text-[#b3b3b3] mb-1">KPI Value</label>
                    <input
                      type="number"
                      className="w-full px-2 py-1 rounded bg-[#202020] border border-[#2a2a2a]"
                      value={selected.options?.value ?? 123456}
                      onChange={(e) => {
                        const value = Number(e.target.value);
                        setLayout((prev) => prev.map((b) => (b.id === selected.id ? { ...b, options: { ...b.options, value } } : b)));
                      }}
                    />
                  </div>
                  <div>
                    <label className="block text-[#b3b3b3] mb-1">Change (%)</label>
                    <input
                      type="number"
                      className="w-full px-2 py-1 rounded bg-[#202020] border border-[#2a2a2a]"
                      value={selected.options?.delta ?? 8.2}
                      onChange={(e) => {
                        const delta = Number(e.target.value);
                        setLayout((prev) => prev.map((b) => (b.id === selected.id ? { ...b, options: { ...b.options, delta } } : b)));
                      }}
                    />
                  </div>
                </div>
              )}
              <div className="mt-3 flex items-center space-x-2">
                <button className="px-3 py-2 rounded-lg bg-[#282828] hover:bg-[#333]" onClick={exportLayout}>Export Layout JSON</button>
                <button
                  className="px-3 py-2 rounded-lg bg-[#282828] hover:bg-[#333]"
                  onClick={() => {
                    try {
                      localStorage.setItem('reportBuilderLayout', JSON.stringify({ mode, layout }));
                    } catch (err) {}
                  }}
                >
                  Save
                </button>
                <button
                  className="px-3 py-2 rounded-lg bg-[#282828] hover:bg-[#333]"
                  onClick={() => {
                    try {
                      const saved = localStorage.getItem('reportBuilderLayout');
                      if (saved) {
                        const parsed = JSON.parse(saved);
                        if (parsed && Array.isArray(parsed.layout)) {
                          setLayout(parsed.layout);
                          if (parsed.mode) setMode(parsed.mode);
                        }
                      }
                    } catch (err) {}
                  }}
                >
                  Load
                </button>
              </div>
            </div>
          )}
        </aside>
      </div>

      {/* Export modal */}
      {showExport && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
          <div className="bg-[#181818] rounded-lg p-6 w-[90%] max-w-2xl border border-[#2a2a2a]">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-lg font-semibold">Export Layout JSON</h4>
              <button className="px-3 py-2 rounded-lg bg-[#282828] hover:bg-[#333]" onClick={closeExport}>Close</button>
            </div>
            <pre className="bg-[#121212] p-4 rounded-lg text-xs overflow-auto max-h-80">
{JSON.stringify({ mode, layout }, null, 2)}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReportBuilder;