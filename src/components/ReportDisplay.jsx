import React from 'react';
import { X, Download, TrendingUp, BarChart3, PieChart as PieChartIcon, Target } from 'lucide-react';
import BarChart from './BarChart';
import PieChart from './PieChart';
import LineChart from './LineChart';
import GaugeChart from './GaugeChart';

const ReportDisplay = ({ report, onClose }) => {
  if (!report) return null;

  const exportReport = () => {
    const reportData = {
      title: report.title,
      generatedAt: new Date().toISOString(),
      data: report.data,
      insights: report.insights
    };

    const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${report.title.toLowerCase().replace(/\s+/g, '-')}-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const renderChart = () => {
    switch (report.chartType) {
      case 'bar':
        return (
          <div className="h-[300px]">
            <BarChart 
              data={report.chartData} 
              xLabel={report.xLabel || "Category"} 
              yLabel={report.yLabel || "Value"} 
              color={report.color || "#E91E63"}
              horizontal={report.horizontal || false}
            />
          </div>
        );
      case 'pie':
        return (
          <div className="h-[300px]">
            <PieChart data={report.chartData} />
          </div>
        );
      case 'line':
        return (
          <div className="h-[300px]">
            <LineChart 
              data={report.chartData} 
              xLabel={report.xLabel || "Time"} 
              yLabel={report.yLabel || "Value"}
            />
          </div>
        );
      case 'gauge':
        return (
          <div className="h-[200px] md:h-[220px] lg:h-[260px]">
            <GaugeChart 
              value={report.value ?? (typeof report.chartData === 'object' && !Array.isArray(report.chartData) ? report.chartData.value : (Array.isArray(report.chartData) ? report.chartData[0]?.value : 0))}
              min={report.min ?? 0}
              max={report.max ?? 120}
              label={report.yLabel || 'Achievement (%)'}
              color={report.color || '#E91E63'}
            />
          </div>
        );
      default:
        return null;
    }
  };

  const renderChartsArray = () => {
    if (!Array.isArray(report.charts) || report.charts.length === 0) return null;
    return (
      <div className="space-y-6">
        {report.charts.map((c, idx) => (
          <div key={idx} className="bg-[#282828] p-4 rounded-lg border border-[#333]">
            <h3 className="text-lg font-medium text-white mb-4 flex items-center space-x-2">
              {c.chartType === 'bar' && <BarChart3 size={20} />}
              {c.chartType === 'pie' && <PieChartIcon size={20} />}
              {c.chartType === 'line' && <TrendingUp size={20} />}
              {c.chartType === 'gauge' && <Target size={20} />}
              <span>{c.chartTitle || `Chart ${idx + 1}`}</span>
            </h3>
            {c.chartType === 'bar' && (
              <div className="h-[300px]">
                <BarChart 
                  data={c.chartData} 
                  xLabel={c.xLabel || "Category"} 
                  yLabel={c.yLabel || "Value"} 
                  color={c.color || "#E91E63"}
                  horizontal={c.horizontal || false}
                />
              </div>
            )}
            {c.chartType === 'pie' && (
              <div className="h-[300px]">
                <PieChart data={c.chartData} />
              </div>
            )}
            {c.chartType === 'line' && (
              <div className="h-[300px]">
                <LineChart 
                  data={c.chartData} 
                  xLabel={c.xLabel || "Time"} 
                  yLabel={c.yLabel || "Value"}
                />
              </div>
            )}
            {c.chartType === 'gauge' && (
              <div className="h-[200px] md:h-[220px] lg:h-[260px]">
                <GaugeChart 
                  value={c.value ?? (typeof c.chartData === 'object' && !Array.isArray(c.chartData) ? c.chartData.value : (Array.isArray(c.chartData) ? c.chartData[0]?.value : 0))}
                  min={c.min ?? 0}
                  max={c.max ?? 120}
                  label={c.yLabel || 'Achievement (%)'}
                  color={c.color || '#E91E63'}
                />
              </div>
            )}
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-[#181818] border border-[#333] rounded-lg shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="bg-[#E91E63] text-white p-4 rounded-t-lg flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <BarChart3 size={20} />
            <span className="font-medium">{report.title}</span>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={exportReport}
              className="hover:bg-[#C2185B] p-1 rounded"
              title="Export Report"
            >
              <Download size={16} />
            </button>
            <button
              onClick={onClose}
              className="hover:bg-[#C2185B] p-1 rounded"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Summary */}
          {report.summary && (
            <div className="bg-[#282828] p-4 rounded-lg border border-[#333]">
              <h3 className="text-lg font-medium text-white mb-2">Executive Summary</h3>
              <p className="text-[#b3b3b3]">{report.summary}</p>
            </div>
          )}

          {/* Single Chart */}
          {report.chartData && !report.charts && (
            <div className="bg-[#282828] p-4 rounded-lg border border-[#333]">
              <h3 className="text-lg font-medium text-white mb-4 flex items-center space-x-2">
                {report.chartType === 'bar' && <BarChart3 size={20} />}
                {report.chartType === 'pie' && <PieChartIcon size={20} />}
                {report.chartType === 'line' && <TrendingUp size={20} />}
                {report.chartType === 'gauge' && <Target size={20} />}
                <span>{report.chartTitle || 'Data Visualization'}</span>
              </h3>
              {renderChart()}
            </div>
          )}

          {/* Multiple Charts */}
          {report.charts && renderChartsArray()}

          {/* Key Metrics */}
          {report.metrics && (
            <div className="bg-[#282828] p-4 rounded-lg border border-[#333]">
              <h3 className="text-lg font-medium text-white mb-4">Key Metrics</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {report.metrics.map((metric, index) => (
                  <div key={index} className="bg-[#333] p-3 rounded">
                    <p className="text-[#b3b3b3] text-sm">{metric.label}</p>
                    <p className="text-white font-bold text-lg">{metric.value}</p>
                    {metric.change && (
                      <p className={`text-sm ${metric.change.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
                        {metric.change}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Data Table */}
          {report.tableData && (
            <div className="bg-[#282828] p-4 rounded-lg border border-[#333]">
              <h3 className="text-lg font-medium text-white mb-4">Detailed Data</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-[#444]">
                      {report.tableHeaders.map((header, index) => (
                        <th key={index} className="text-left p-2 text-[#b3b3b3]">{header}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {report.tableData.map((row, index) => (
                      <tr key={index} className="border-b border-[#444] hover:bg-[#333]">
                        {row.map((cell, cellIndex) => (
                          <td key={cellIndex} className="p-2 text-white">{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Insights */}
          {report.insights && (
            <div className="bg-[#282828] p-4 rounded-lg border border-[#333]">
              <h3 className="text-lg font-medium text-white mb-4">Key Insights</h3>
              <ul className="space-y-2">
                {report.insights.map((insight, index) => (
                  <li key={index} className="text-[#b3b3b3] flex items-start space-x-2">
                    <span className="text-[#E91E63] mt-1">•</span>
                    <span>{insight}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReportDisplay;