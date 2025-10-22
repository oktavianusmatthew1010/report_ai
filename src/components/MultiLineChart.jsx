import React, { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';

// Props:
// series: Array<{ name: string, data: Array<{ label: string, value: number|null }>, color?: string }>
// xLabel: string
// yLabel: string
// fill: boolean (default false)
// showLegend: boolean (default true)
const MultiLineChart = ({ series = [], xLabel, yLabel, fill = false, showLegend = true }) => {
  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  useEffect(() => {
    if (chartInstance.current) {
      chartInstance.current.destroy();
    }

    if (!chartRef.current) return;

    const ctx = chartRef.current.getContext('2d');

    // Build a unified label set
    const labelSet = new Set();
    series.forEach(s => {
      (s.data || []).forEach(p => {
        if (p && typeof p.label !== 'undefined') labelSet.add(p.label);
      });
    });
    const labels = Array.from(labelSet);
    labels.sort();

    // Align each dataset to the unified labels
    const datasets = series.map((s) => {
      const map = new Map();
      (s.data || []).forEach(p => {
        map.set(p.label, p.value);
      });
      const aligned = labels.map(l => (map.has(l) ? map.get(l) : null));
      const color = s.color || '#1DB954';
      return {
        label: s.name,
        data: aligned,
        backgroundColor: fill ? `${color}20` : 'transparent',
        borderColor: color,
        pointBackgroundColor: color,
        pointBorderColor: '#121212',
        pointHoverBackgroundColor: '#FFFFFF',
        pointHoverBorderColor: color,
        borderWidth: 2,
        pointRadius: 3,
        pointHoverRadius: 5,
        tension: 0.2,
        fill,
      };
    });

    chartInstance.current = new Chart(ctx, {
      type: 'line',
      data: {
        labels,
        datasets,
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: showLegend,
            labels: {
              color: '#FFFFFF',
              font: { family: 'Inter, sans-serif' },
            },
          },
          tooltip: {
            backgroundColor: '#121212',
            titleColor: '#FFFFFF',
            bodyColor: '#b3b3b3',
            titleFont: { family: 'Inter, sans-serif', size: 14, weight: 'bold' },
            bodyFont: { family: 'Inter, sans-serif', size: 12 },
            padding: 12,
            cornerRadius: 6,
            displayColors: true,
          },
        },
        scales: {
          x: {
            grid: { display: false, drawBorder: false },
            ticks: { color: '#b3b3b3', font: { family: 'Inter, sans-serif' } },
            title: { display: true, text: xLabel, color: '#FFFFFF', font: { family: 'Inter, sans-serif', size: 12 }, padding: { top: 10 } },
          },
          y: {
            grid: { color: 'rgba(255, 255, 255, 0.1)', drawBorder: false },
            ticks: { color: '#b3b3b3', font: { family: 'Inter, sans-serif' }, precision: 1 },
            title: { display: true, text: yLabel, color: '#FFFFFF', font: { family: 'Inter, sans-serif', size: 12 }, padding: { bottom: 10 } },
            beginAtZero: false,
          },
        },
      },
    });

    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, [series, xLabel, yLabel, fill, showLegend]);

  return <canvas ref={chartRef} />;
};

export default MultiLineChart;