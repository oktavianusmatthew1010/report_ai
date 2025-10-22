import React, { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';

// Gauge chart using a semi-doughnut built with Chart.js
// Props:
// - value: current value to display
// - min: minimum scale (default 0)
// - max: maximum scale (default 100)
// - label: center label text
// - color: arc color
// - trackColor: remainder arc color
const GaugeChart = ({
  value = 0,
  min = 0,
  max = 100,
  label = 'Achievement (%)',
  color = '#E91E63',
  trackColor = 'rgba(255, 255, 255, 0.1)',
  variant = 'needle', // 'needle' | 'arc' | 'meter'
  needleColor = '#509BF5',
  showEndLabels = true,
  minLabel,
  maxLabel
}) => {
  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  useEffect(() => {
    if (chartInstance.current) {
      chartInstance.current.destroy();
    }

    if (!chartRef.current) return;

    const ctx = chartRef.current.getContext('2d');

    const clamped = Math.max(min, Math.min(max, value));
    const progress = clamped - min;
    const total = max - min;
    const remainder = Math.max(0, total - progress);

    // Color state by thresholds
    const progressColor = (() => {
      const pct = (clamped / max) * 100;
      if (pct < 60) return '#EF4444'; // red
      if (pct < 90) return '#F59E0B'; // amber
      return color; // default brand accent
    })();

    // Plugin to render central text
    const centerTextPlugin = {
      id: 'centerTextPlugin',
      afterDraw: (chart) => {
        const { ctx } = chart;
        ctx.save();
        ctx.fillStyle = '#FFFFFF';
        ctx.textAlign = 'center';

        if (variant === 'meter') {
          const { left, right, top, bottom } = chart.chartArea;
          const midX = (left + right) / 2;
          const midY = top + (bottom - top) * 0.4;
          // Value
          ctx.font = '600 18px Inter, sans-serif';
          ctx.fillText(`${clamped}%`, midX, midY);
          // Label
          ctx.fillStyle = '#b3b3b3';
          ctx.font = '400 12px Inter, sans-serif';
          ctx.fillText(label, midX, midY + 18);
        } else {
          const { width } = chart;
          const midX = width / 2;
          const midY = chart.chartArea.bottom; // bottom of the chart area
          const offsetY = 16; // lift text slightly above bottom
          // Value
          ctx.font = '600 18px Inter, sans-serif';
          ctx.fillText(`${clamped}%`, midX, midY - offsetY - 6);
          // Label
          ctx.fillStyle = '#b3b3b3';
          ctx.font = '400 12px Inter, sans-serif';
          ctx.fillText(label, midX, midY - offsetY + 14);
        }
        ctx.restore();
      }
    };

    // Optional needle pointer overlay
    const needlePlugin = {
      id: 'needlePlugin',
      afterDraw: (chart) => {
        if (variant !== 'needle') return;
        const meta = chart.getDatasetMeta(0);
        if (!meta || !meta.data || !meta.data.length) return;
        const arc = meta.data[0];
        const cx = arc.x;
        const cy = arc.y;
        const outer = arc.outerRadius;

        const ratio = Math.max(0, Math.min(1, (clamped - min) / (max - min)));
        const angle = -Math.PI + ratio * Math.PI; // match semi circle rotation

        const length = outer * 0.9;
        const hub = 6;
        const width = 8; // triangle base thickness

        const { ctx } = chart;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(angle);
        ctx.fillStyle = needleColor;
        // triangle needle (pointing right in local coords)
        ctx.beginPath();
        ctx.moveTo(0, -width / 2);
        ctx.lineTo(length, 0);
        ctx.lineTo(0, width / 2);
        ctx.closePath();
        ctx.fill();
        // hub circle
        ctx.beginPath();
        ctx.arc(0, 0, hub, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    };

    // End labels for min/max along the gauge base
    const endLabelsPlugin = {
      id: 'endLabelsPlugin',
      afterDraw: (chart) => {
        if (!showEndLabels) return;
        const { ctx } = chart;
        ctx.save();
        ctx.fillStyle = '#b3b3b3';
        ctx.font = '400 12px Inter, sans-serif';
        ctx.textAlign = 'left';
        if (variant === 'meter') {
          const { left, right, bottom } = chart.chartArea;
          const offsetY = 4;
          ctx.fillText(`${minLabel ?? `${min}${typeof min === 'number' ? '%' : ''}`}`, left, bottom - offsetY);
          ctx.textAlign = 'right';
          ctx.fillText(`${maxLabel ?? `${max}${typeof max === 'number' ? '%' : ''}`}`, right, bottom - offsetY);
        } else {
          const meta = chart.getDatasetMeta(0);
          if (!meta || !meta.data || !meta.data.length) { ctx.restore(); return; }
          const arc = meta.data[0];
          const cx = arc.x;
          const outer = arc.outerRadius;
          const bottomY = chart.chartArea.bottom;
          const offsetY = 2;
          const leftX = cx - outer;
          const rightX = cx + outer;
          // min label (left)
          ctx.fillText(`${minLabel ?? `${min}${typeof min === 'number' ? '%' : ''}`}`, leftX, bottomY - offsetY);
          // max label (right)
          ctx.textAlign = 'right';
          ctx.fillText(`${maxLabel ?? `${max}${typeof max === 'number' ? '%' : ''}`}`, rightX, bottomY - offsetY);
        }
        ctx.restore();
      }
    };

    if (variant === 'meter') {
      // Horizontal stacked meter bar
      chartInstance.current = new Chart(ctx, {
        type: 'bar',
        data: {
          labels: [''],
          datasets: [
            {
              label: 'Progress',
              data: [progress],
              backgroundColor: progressColor,
              stack: 'meter',
              borderRadius: 8,
              borderSkipped: false,
              barThickness: 28,
              maxBarThickness: 32,
            },
            {
              label: 'Remainder',
              data: [remainder],
              backgroundColor: trackColor,
              stack: 'meter',
              borderRadius: 8,
              borderSkipped: false,
              barThickness: 28,
              maxBarThickness: 32,
            }
          ]
        },
        options: {
          indexAxis: 'y',
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: {
              backgroundColor: '#121212',
              titleColor: '#FFFFFF',
              bodyColor: '#b3b3b3',
              titleFont: { family: 'Inter, sans-serif', size: 14, weight: 'bold' },
              bodyFont: { family: 'Inter, sans-serif', size: 12 },
              padding: 12,
              cornerRadius: 6,
              displayColors: true,
              callbacks: {
                label: (context) => {
                  const isProgress = context.datasetIndex === 0;
                  if (isProgress) return `Progress: ${clamped}%`;
                  return `Remaining: ${Math.max(0, (max - clamped)).toFixed(1)}%`;
                }
              }
            }
          },
          scales: {
            x: {
              stacked: true,
              grid: { display: false, drawBorder: false },
              ticks: { display: false },
            },
            y: {
              stacked: true,
              grid: { display: false, drawBorder: false },
              ticks: { display: false },
            }
          }
        },
        plugins: [centerTextPlugin, endLabelsPlugin]
      });
    } else {
      // Original semi-doughnut gauge
      chartInstance.current = new Chart(ctx, {
        type: 'doughnut',
        data: {
          labels: ['Progress', 'Remainder'],
          datasets: [
            {
              data: [progress, remainder],
              backgroundColor: [progressColor, trackColor],
              borderWidth: 0,
              cutout: '70%'
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          rotation: -Math.PI, // start at the bottom
          circumference: Math.PI, // semi circle
          plugins: {
            legend: { display: false },
            tooltip: {
              backgroundColor: '#121212',
              titleColor: '#FFFFFF',
              bodyColor: '#b3b3b3',
              titleFont: { family: 'Inter, sans-serif', size: 14, weight: 'bold' },
              bodyFont: { family: 'Inter, sans-serif', size: 12 },
              padding: 12,
              cornerRadius: 6,
              displayColors: false,
              callbacks: {
                label: (context) => {
                  const val = context.parsed;
                  if (context.dataIndex === 0) {
                    return `Progress: ${(clamped).toFixed(1)}%`;
                  }
                  return `Remaining: ${Math.max(0, (max - clamped)).toFixed(1)}%`;
                }
              }
            }
          }
        },
        plugins: [centerTextPlugin, needlePlugin, endLabelsPlugin]
      });
    }

    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, [value, min, max, label, color, trackColor, variant, needleColor, showEndLabels, minLabel, maxLabel]);

  return <canvas ref={chartRef} />;
};

export default GaugeChart;