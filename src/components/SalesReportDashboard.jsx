import React, { useState } from 'react';
import { TrendingUp, Target, Store, Users, Calendar, Filter, Download } from 'lucide-react';
import BarChart from './BarChart';
import PieChart from './PieChart';
import LineChart from './LineChart';
import GaugeChart from './GaugeChart';
import { salesReportingData } from '../data/reportingData';

const SalesReportDashboard = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('TY');
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [selectedChannel, setSelectedChannel] = useState('All');
  const [section22To28View, setSection22To28View] = useState('cards');
  const [section12To21View, setSection12To21View] = useState('cards');

  const { allSales, timeSales, brandAnalysis, channelAnalysis, targetTm, outletMetrics } = salesReportingData;
  const { operationalMetrics } = salesReportingData;
  const { productAndDistributionMetrics } = salesReportingData;

  // Prepare chart data
  const salesClassificationData = [
    { label: 'All Products', value: allSales.all.total / 1000 },
    { label: 'NPD', value: allSales.npd.total / 1000 },
    { label: 'PF', value: allSales.pf.total / 1000 }
  ];

  const brandPerformanceData = [
    { label: 'Premium', value: brandAnalysis.premium.share },
    { label: 'Popular', value: brandAnalysis.popular.share },
    { label: 'Other', value: brandAnalysis.other.share }
  ];

  const channelPerformanceData = Object.entries(channelAnalysis).map(([key, data]) => ({
    label: key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase()),
    value: data.share
  }));

  const timeTrendData = [
    { label: 'LY Sales', value: timeSales.lySales.total / 1000 },
    { label: 'TY MTD', value: timeSales.tyMtdSales.total / 1000 },
    { label: 'LY MTD', value: timeSales.lyMtdSales.total / 1000 },
    { label: 'L3M AVG', value: timeSales.l3mAvgMtdSales.total / 1000 }
  ];

  const topProductsData = allSales.topProducts.map(product => ({
    label: product.name.substring(0, 20) + '...',
    value: product.sales / 1000
  }));

  const exportReport = () => {
    const reportData = {
      generatedAt: new Date().toISOString(),
      filters: { period: selectedPeriod, brand: selectedBrand, channel: selectedChannel },
      salesSummary: allSales,
      targets: targetTm,
      outlets: outletMetrics,
      brands: brandAnalysis,
      channels: channelAnalysis
    };

    const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sales-report-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Header with Filters */}
      <div className="bg-[#181818] p-6 rounded-lg shadow-lg">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0">
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">Sales Reporting Dashboard</h2>
            <p className="text-[#b3b3b3]">Comprehensive Indonesian Beauty Market Analysis</p>
          </div>
          
          <div className="flex flex-wrap gap-3">
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="bg-[#282828] border border-[#333] text-white px-3 py-2 rounded-lg text-sm"
            >
              <option value="TY">This Year</option>
              <option value="LY">Last Year</option>
              <option value="MTD">Month to Date</option>
            </select>
            
            <select
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
              className="bg-[#282828] border border-[#333] text-white px-3 py-2 rounded-lg text-sm"
            >
              <option value="All">All Brands</option>
              <option value="Premium">Premium</option>
              <option value="Popular">Popular</option>
              <option value="Other">Other</option>
            </select>
            
            <select
              value={selectedChannel}
              onChange={(e) => setSelectedChannel(e.target.value)}
              className="bg-[#282828] border border-[#333] text-white px-3 py-2 rounded-lg text-sm"
            >
              <option value="All">All Channels</option>
              <option value="Online">Online</option>
              <option value="Store">Convenience Store</option>
              <option value="Supermarket">Supermarket</option>
            </select>
            
            <button
              onClick={exportReport}
              className="bg-[#E91E63] hover:bg-[#C2185B] text-white px-4 py-2 rounded-lg text-sm flex items-center space-x-2"
            >
              <Download size={16} />
              <span>Export</span>
            </button>
          </div>
        </div>
      </div>

      {/* Key Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-[#181818] p-6 rounded-lg shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[#b3b3b3] text-sm">Total Sales (TY)</p>
              <p className="text-2xl font-bold text-white">Rp {(allSales.all.total / 1000000).toFixed(1)}M</p>
              <p className="text-green-400 text-sm">+{Math.abs(timeSales.lySales.growth)}% vs LY</p>
            </div>
            <TrendingUp className="text-[#E91E63]" size={24} />
          </div>
        </div>

        <div className="bg-[#181818] p-6 rounded-lg shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[#b3b3b3] text-sm">Target Achievement</p>
              <p className="text-2xl font-bold text-white">{targetTm.percentage}%</p>
              <p className="text-green-400 text-sm">+Rp {(targetTm.variance / 1000).toFixed(0)}K</p>
            </div>
            <Target className="text-[#E91E63]" size={24} />
          </div>
        </div>

        <div className="bg-[#181818] p-6 rounded-lg shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[#b3b3b3] text-sm">Active Outlets</p>
              <p className="text-2xl font-bold text-white">{outletMetrics.activeOutlets.all}</p>
              <p className="text-blue-400 text-sm">{outletMetrics.activeOutlets.activationRate}% activation</p>
            </div>
            <Store className="text-[#E91E63]" size={24} />
          </div>
        </div>

        <div className="bg-[#181818] p-6 rounded-lg shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[#b3b3b3] text-sm">Total Transactions</p>
              <p className="text-2xl font-bold text-white">{allSales.all.count.toLocaleString()}</p>
              <p className="text-purple-400 text-sm">Avg: Rp {allSales.all.avgOrder.toFixed(0)}K</p>
            </div>
            <Users className="text-[#E91E63]" size={24} />
          </div>
        </div>
      </div>

      {/* Sales Classification & Top Products */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-[#181818] p-6 rounded-lg shadow-lg">
          <h3 className="text-xl font-bold mb-4 text-white">1. All Sales (All, NPD, PF) - Product TOP</h3>
          <div className="h-[300px] mb-4">
            <BarChart 
              data={salesClassificationData} 
              xLabel="Product Type" 
              yLabel="Sales (Million Rp)" 
              color="#E91E63"
            />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-[#b3b3b3]">All Products:</span>
              <span className="text-white">Rp {(allSales.all.total / 1000000).toFixed(1)}M</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-[#b3b3b3]">NPD Products:</span>
              <span className="text-white">Rp {(allSales.npd.total / 1000000).toFixed(1)}M</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-[#b3b3b3]">PF Products:</span>
              <span className="text-white">Rp {(allSales.pf.total / 1000000).toFixed(1)}M</span>
            </div>
          </div>
        </div>

        <div className="bg-[#181818] p-6 rounded-lg shadow-lg">
          <h3 className="text-xl font-bold mb-4 text-white">Top 5 Products Performance</h3>
          <div className="h-[300px] mb-4">
            <BarChart 
              data={topProductsData} 
              xLabel="Product" 
              yLabel="Sales (Thousand Rp)" 
              color="#9C27B0"
              horizontal={true}
            />
          </div>
          <div className="space-y-2">
            {allSales.topProducts.slice(0, 3).map((product, index) => (
              <div key={index} className="flex justify-between text-sm">
                <span className="text-[#b3b3b3]">{index + 1}. {product.name.substring(0, 25)}...</span>
                <span className="text-white">{product.type}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Time-based Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-[#181818] p-6 rounded-lg shadow-lg">
          <h3 className="text-xl font-bold mb-4 text-white">2-5. Time-based Sales Analysis</h3>
          <div className="h-[300px] mb-4">
            <BarChart 
              data={timeTrendData} 
              xLabel="Period" 
              yLabel="Sales (Million Rp)" 
              color="#FF5722"
            />
          </div>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-[#b3b3b3]">LY Sales:</p>
              <p className="text-white font-medium">Rp {(timeSales.lySales.total / 1000000).toFixed(1)}M</p>
            </div>
            <div>
              <p className="text-[#b3b3b3]">TY MTD:</p>
              <p className="text-white font-medium">Rp {(timeSales.tyMtdSales.total / 1000000).toFixed(1)}M</p>
            </div>
            <div>
              <p className="text-[#b3b3b3]">LY MTD:</p>
              <p className="text-white font-medium">Rp {(timeSales.lyMtdSales.total / 1000000).toFixed(1)}M</p>
            </div>
            <div>
              <p className="text-[#b3b3b3]">L3M AVG:</p>
              <p className="text-white font-medium">Rp {(timeSales.l3mAvgMtdSales.total / 1000000).toFixed(1)}M</p>
            </div>
          </div>
        </div>

        <div className="bg-[#181818] p-6 rounded-lg shadow-lg">
          <h3 className="text-xl font-bold mb-4 text-white">8. Target TM Achievement</h3>
          <div className="space-y-4">
            {/* Gauge Chart Visualization */}
            <div className="bg-[#282828] p-4 rounded-lg border border-[#333]">
              <div className="flex items-center space-x-2 mb-3">
                <Target size={18} className="text-[#E91E63]" />
                <span className="text-white font-medium">Target Achievement Gauge</span>
              </div>
              <div className="h-[200px] md:h-[220px] lg:h-[260px]">
                <GaugeChart 
                  value={targetTm.percentage}
                  min={0}
                  max={120}
                  label={'Achievement (%)'}
                  color={'#4CAF50'}
                />
              </div>
            </div>

            <div className="bg-[#282828] p-4 rounded-lg">
              <div className="flex justify-between items-center mb-2">
                <span className="text-[#b3b3b3]">Monthly Target</span>
                <span className="text-white font-bold">Rp {(targetTm.monthly / 1000000).toFixed(1)}M</span>
              </div>
              <div className="w-full bg-[#333] rounded-full h-3">
                <div 
                  className="bg-gradient-to-r from-[#E91E63] to-[#F06292] h-3 rounded-full transition-all duration-500"
                  style={{ width: `${Math.min(targetTm.percentage, 100)}%` }}
                ></div>
              </div>
              <div className="flex justify-between mt-2 text-sm">
                <span className="text-[#b3b3b3]">Achieved: Rp {(targetTm.achieved / 1000000).toFixed(1)}M</span>
                <span className={`font-bold ${targetTm.percentage >= 100 ? 'text-green-400' : 'text-yellow-400'}`}>
                  {targetTm.percentage}%
                </span>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#282828] p-3 rounded-lg text-center">
                <p className="text-[#b3b3b3] text-sm">Variance</p>
                <p className={`font-bold ${targetTm.variance > 0 ? 'text-green-400' : 'text-red-400'}`}>
                  {targetTm.variance > 0 ? '+' : ''}Rp {(Math.abs(targetTm.variance) / 1000).toFixed(0)}K
                </p>
              </div>
              <div className="bg-[#282828] p-3 rounded-lg text-center">
                <p className="text-[#b3b3b3] text-sm">Status</p>
                <p className={`font-bold ${targetTm.status === 'exceeded' ? 'text-green-400' : 'text-yellow-400'}`}>
                  {targetTm.status === 'exceeded' ? 'Exceeded' : 'In Progress'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Brand & Channel Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-[#181818] p-6 rounded-lg shadow-lg">
          <h3 className="text-xl font-bold mb-4 text-white">6. Brand-based Analysis</h3>
          <div className="h-[300px] mb-4">
            <PieChart data={brandPerformanceData} />
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center p-2 bg-[#282828] rounded">
              <div>
                <p className="text-white font-medium">Premium Brands</p>
                <p className="text-[#b3b3b3] text-sm">{brandAnalysis.premium.brands.join(', ')}</p>
              </div>
              <div className="text-right">
                <p className="text-[#E91E63] font-bold">{brandAnalysis.premium.share}%</p>
                <p className="text-green-400 text-sm">+{brandAnalysis.premium.growth}%</p>
              </div>
            </div>
            <div className="flex justify-between items-center p-2 bg-[#282828] rounded">
              <div>
                <p className="text-white font-medium">Popular Brands</p>
                <p className="text-[#b3b3b3] text-sm">{brandAnalysis.popular.brands.join(', ')}</p>
              </div>
              <div className="text-right">
                <p className="text-[#9C27B0] font-bold">{brandAnalysis.popular.share}%</p>
                <p className="text-red-400 text-sm">{brandAnalysis.popular.growth}%</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-[#181818] p-6 rounded-lg shadow-lg">
          <h3 className="text-xl font-bold mb-4 text-white">7. Channel Performance</h3>
          <div className="h-[300px] mb-4">
            <BarChart 
              data={channelPerformanceData} 
              xLabel="Channel" 
              yLabel="Market Share (%)" 
              color="#4CAF50"
            />
          </div>
          <div className="space-y-2">
            {Object.entries(channelAnalysis).slice(0, 3).map(([key, data], index) => (
              <div key={index} className="flex justify-between text-sm">
                <span className="text-[#b3b3b3]">
                  {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}:
                </span>
                <span className="text-white">{data.share}% {data.outlets && `(${data.outlets} outlets)`}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Outlet Management */}
      <div className="bg-[#181818] p-6 rounded-lg shadow-lg">
        <h3 className="text-xl font-bold mb-6 text-white">9-11. Outlet Management (RO & AO)</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-4">
            <h4 className="text-lg font-medium text-white">Registered Outlets (RO)</h4>
            <div className="space-y-2">
              <div className="flex justify-between p-3 bg-[#282828] rounded">
                <span className="text-[#b3b3b3]">Total RO</span>
                <span className="text-white font-bold">{outletMetrics.registeredOutlets.all}</span>
              </div>
              <div className="flex justify-between p-2 bg-[#333] rounded text-sm">
                <span className="text-[#b3b3b3]">NPD</span>
                <span className="text-white">{outletMetrics.registeredOutlets.npd}</span>
              </div>
              <div className="flex justify-between p-2 bg-[#333] rounded text-sm">
                <span className="text-[#b3b3b3]">PF</span>
                <span className="text-white">{outletMetrics.registeredOutlets.pf}</span>
              </div>
              <div className="flex justify-between p-2 bg-[#333] rounded text-sm">
                <span className="text-[#b3b3b3]">Other</span>
                <span className="text-white">{outletMetrics.registeredOutlets.other}</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-lg font-medium text-white">Active Outlets (AO)</h4>
            <div className="space-y-2">
              <div className="flex justify-between p-3 bg-[#282828] rounded">
                <span className="text-[#b3b3b3]">Total AO</span>
                <span className="text-white font-bold">{outletMetrics.activeOutlets.all}</span>
              </div>
              <div className="flex justify-between p-2 bg-[#333] rounded text-sm">
                <span className="text-[#b3b3b3]">NPD</span>
                <span className="text-white">{outletMetrics.activeOutlets.npd}</span>
              </div>
              <div className="flex justify-between p-2 bg-[#333] rounded text-sm">
                <span className="text-[#b3b3b3]">PF</span>
                <span className="text-white">{outletMetrics.activeOutlets.pf}</span>
              </div>
              <div className="flex justify-between p-2 bg-[#333] rounded text-sm">
                <span className="text-[#b3b3b3]">Activation Rate</span>
                <span className="text-green-400 font-bold">{outletMetrics.activeOutlets.activationRate}%</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-lg font-medium text-white">MTD Active Outlets</h4>
            <div className="space-y-2">
              <div className="flex justify-between p-3 bg-[#282828] rounded">
                <span className="text-[#b3b3b3]">Current MTD</span>
                <span className="text-white font-bold">{outletMetrics.mtdActiveOutlets.current}</span>
              </div>
              <div className="flex justify-between p-2 bg-[#333] rounded text-sm">
                <span className="text-[#b3b3b3]">Target</span>
                <span className="text-white">{outletMetrics.mtdActiveOutlets.target}</span>
              </div>
              <div className="flex justify-between p-2 bg-[#333] rounded text-sm">
                <span className="text-[#b3b3b3]">Achievement</span>
                <span className="text-yellow-400">{outletMetrics.mtdActiveOutlets.achievement}%</span>
              </div>
              <div className="flex justify-between p-2 bg-[#333] rounded text-sm">
                <span className="text-[#b3b3b3]">New Activations</span>
                <span className="text-blue-400">+{outletMetrics.mtdActiveOutlets.newActivations}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Operational Metrics: Salesman & Effective Calls */}
      <div className="bg-[#181818] p-6 rounded-lg shadow-lg mt-6">
        <h3 className="text-xl font-bold mb-4 text-white">12-21. Operational Metrics (Salesman & EC)</h3>
        {/* Toggle: Show Cards vs Show Charts */}
        <div className="flex items-center gap-3 mb-6">
          <button
            onClick={() => setSection12To21View('cards')}
            className={`px-3 py-1 rounded-md text-sm ${section12To21View === 'cards' ? 'bg-[#333] text-white' : 'bg-transparent text-[#b3b3b3] border border-[#333]'}`}
          >
            Show Cards
          </button>
          <button
            onClick={() => setSection12To21View('charts')}
            className={`px-3 py-1 rounded-md text-sm ${section12To21View === 'charts' ? 'bg-[#333] text-white' : 'bg-transparent text-[#b3b3b3] border border-[#333]'}`}
          >
            Show Charts
          </button>
        </div>

        {section12To21View === 'cards' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* 11. All MTD AO */}
          <div className="bg-[#282828] p-4 rounded-lg border border-[#333]">
            <p className="text-[#b3b3b3] text-sm">11. All MTD AO</p>
            <p className="text-white font-bold text-2xl">{outletMetrics.mtdActiveOutlets.current}</p>
            <p className="text-[#b3b3b3] text-xs">Target: {outletMetrics.mtdActiveOutlets.target} | Achievement {outletMetrics.mtdActiveOutlets.achievement}%</p>
          </div>

          {/* 12. All L3M AVG AO */}
          <div className="bg-[#282828] p-4 rounded-lg border border-[#333]">
            <p className="text-[#b3b3b3] text-sm">12. All L3M AVG AO</p>
            <p className="text-white font-bold text-2xl">{operationalMetrics.ao.l3mAvgAll}</p>
            <p className="text-[#b3b3b3] text-xs">Average active outlets over last 3 months</p>
          </div>

          {/* 13. Exc + Mix No. Salesman */}
          <div className="bg-[#282828] p-4 rounded-lg border border-[#333]">
            <p className="text-[#b3b3b3] text-sm">13. Exc + Mix No. Salesman</p>
            <p className="text-white font-bold text-2xl">{operationalMetrics.salesman.excMix.count}</p>
            <p className="text-[#b3b3b3] text-xs">Exclusive + Mix total</p>
          </div>

          {/* 14. Exc + Mix No. Salesman Active (STAR) */}
          <div className="bg-[#282828] p-4 rounded-lg border border-[#333]">
            <p className="text-[#b3b3b3] text-sm">14. Exc + Mix No. Salesman Active (STAR)</p>
            <p className="text-white font-bold text-2xl">{operationalMetrics.salesman.excMix.activeStar}</p>
            <p className="text-[#b3b3b3] text-xs">Active STAR salesmen</p>
          </div>

          {/* 15. Exc No. Salesman */}
          <div className="bg-[#282828] p-4 rounded-lg border border-[#333]">
            <p className="text-[#b3b3b3] text-sm">15. Exc No. Salesman</p>
            <p className="text-white font-bold text-2xl">{operationalMetrics.salesman.exc.count}</p>
            <p className="text-[#b3b3b3] text-xs">Exclusive channel</p>
          </div>

          {/* 16. Exc No. Salesman Active (STAR) */}
          <div className="bg-[#282828] p-4 rounded-lg border border-[#333]">
            <p className="text-[#b3b3b3] text-sm">16. Exc No. Salesman Active (STAR)</p>
            <p className="text-white font-bold text-2xl">{operationalMetrics.salesman.exc.activeStar}</p>
            <p className="text-[#b3b3b3] text-xs">Exclusive active STAR salesmen</p>
          </div>

          {/* 17. Mix No. Salesman */}
          <div className="bg-[#282828] p-4 rounded-lg border border-[#333]">
            <p className="text-[#b3b3b3] text-sm">17. Mix No. Salesman</p>
            <p className="text-white font-bold text-2xl">{operationalMetrics.salesman.mix.count}</p>
            <p className="text-[#b3b3b3] text-xs">Mix channel</p>
          </div>

          {/* 18. Mix No. Salesman Active (STAR) */}
          <div className="bg-[#282828] p-4 rounded-lg border border-[#333]">
            <p className="text-[#b3b3b3] text-sm">18. Mix No. Salesman Active (STAR)</p>
            <p className="text-white font-bold text-2xl">{operationalMetrics.salesman.mix.activeStar}</p>
            <p className="text-[#b3b3b3] text-xs">Mix active STAR salesmen</p>
          </div>

          {/* 19. Exc + Mix Effective Call (EC) (STAR) */}
          <div className="bg-[#282828] p-4 rounded-lg border border-[#333]">
            <p className="text-[#b3b3b3] text-sm">19. Exc + Mix Effective Call (EC) (STAR)</p>
            <p className="text-white font-bold text-2xl">{operationalMetrics.effectiveCalls.excMixStar.toLocaleString()}</p>
            <p className="text-[#b3b3b3] text-xs">Total effective calls</p>
          </div>

          {/* 20. Exc + Mix AVG EC / Salesman (STAR) */}
          <div className="bg-[#282828] p-4 rounded-lg border border-[#333]">
            <p className="text-[#b3b3b3] text-sm">20. Exc + Mix AVG EC / Salesman (STAR)</p>
            <p className="text-white font-bold text-2xl">{operationalMetrics.effectiveCalls.avgPerSalesmanStar}</p>
            <p className="text-[#b3b3b3] text-xs">Average EC per STAR salesman</p>
          </div>

          {/* 21. All Total Qty */}
          <div className="bg-[#282828] p-4 rounded-lg border border-[#333]">
            <p className="text-[#b3b3b3] text-sm">21. All Total Qty</p>
            <p className="text-white font-bold text-2xl">{salesReportingData.operationalMetrics.totalQtyAll.toLocaleString()}</p>
            <p className="text-[#b3b3b3] text-xs">Total units</p>
          </div>
        </div>
        )}

        {section12To21View === 'charts' && (
        <div className="mt-6">
          <h4 className="text-lg font-medium text-white mb-4">Charts (12–21)</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* 12. AO: MTD vs L3M AVG */}
            <div className="bg-[#282828] p-4 rounded-lg border border-[#333]">
              <p className="text-[#b3b3b3] text-sm mb-2">12. AO: MTD vs L3M AVG</p>
              <div className="h-[240px]">
                <BarChart 
                  data={[
                    { label: 'MTD AO', value: operationalMetrics.ao.mtdAll },
                    { label: 'L3M AVG AO', value: operationalMetrics.ao.l3mAvgAll }
                  ]}
                  xLabel="Metric"
                  yLabel="Outlets"
                  color="#FF9800"
                />
              </div>
            </div>

            {/* 13. Salesmen Count by Type */}
            <div className="bg-[#282828] p-4 rounded-lg border border-[#333]">
              <p className="text-[#b3b3b3] text-sm mb-2">13. Salesmen Count by Type</p>
              <div className="h-[240px]">
                <BarChart 
                  data={[
                    { label: 'Exclusive', value: operationalMetrics.salesman.exc.count },
                    { label: 'Mix', value: operationalMetrics.salesman.mix.count },
                    { label: 'Exc+Mix', value: operationalMetrics.salesman.excMix.count }
                  ]}
                  xLabel="Type"
                  yLabel="Salesmen"
                  color="#03A9F4"
                />
              </div>
            </div>

            {/* 14–16–18. Active STAR Salesmen by Type */}
            <div className="bg-[#282828] p-4 rounded-lg border border-[#333]">
              <p className="text-[#b3b3b3] text-sm mb-2">14/16/18. Active STAR Salesmen</p>
              <div className="h-[240px]">
                <BarChart 
                  data={[
                    { label: 'Exclusive Active', value: operationalMetrics.salesman.exc.activeStar },
                    { label: 'Mix Active', value: operationalMetrics.salesman.mix.activeStar },
                    { label: 'Exc+Mix Active', value: operationalMetrics.salesman.excMix.activeStar }
                  ]}
                  xLabel="Type"
                  yLabel="Active STAR"
                  color="#8BC34A"
                />
              </div>
            </div>

            {/* 19–20. Effective Calls & AVG EC */}
            <div className="bg-[#282828] p-4 rounded-lg border border-[#333]">
              <p className="text-[#b3b3b3] text-sm mb-2">19/20. Effective Calls (STAR)</p>
              <div className="h-[240px]">
                <BarChart 
                  data={[
                    { label: 'Total EC (STAR)', value: operationalMetrics.effectiveCalls.excMixStar },
                    { label: 'Avg EC/Salesman', value: operationalMetrics.effectiveCalls.avgPerSalesmanStar }
                  ]}
                  xLabel="Metric"
                  yLabel="Calls"
                  color="#673AB7"
                />
              </div>
            </div>

            {/* 21. All Total Qty */}
            <div className="bg-[#282828] p-4 rounded-lg border border-[#333]">
              <p className="text-[#b3b3b3] text-sm mb-2">21. All Total Qty</p>
              <div className="h-[240px]">
                <BarChart 
                  data={[{ label: 'Total Qty', value: operationalMetrics.totalQtyAll }]}
                  xLabel="Metric"
                  yLabel="Units"
                  color="#E91E63"
                />
              </div>
            </div>
          </div>
        </div>
        )}
      </div>

      {/* Product, Distributor & SKU Metrics */}
      <div className="bg-[#181818] p-6 rounded-lg shadow-lg mt-6">
        <h3 className="text-xl font-bold mb-4 text-white">22-28. Product, Distributor & SKU Metrics</h3>
        {/* Toggle: Show Cards vs Show Charts */}
        <div className="flex items-center gap-3 mb-6">
          <button
            onClick={() => setSection22To28View('cards')}
            className={`px-3 py-1 rounded-md text-sm ${section22To28View === 'cards' ? 'bg-[#333] text-white' : 'bg-transparent text-[#b3b3b3] border border-[#333]'}`}
          >
            Show Cards
          </button>
          <button
            onClick={() => setSection22To28View('charts')}
            className={`px-3 py-1 rounded-md text-sm ${section22To28View === 'charts' ? 'bg-[#333] text-white' : 'bg-transparent text-[#b3b3b3] border border-[#333]'}`}
          >
            Show Charts
          </button>
        </div>

        {section22To28View === 'cards' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* 22. All Total Line (SKU) */}
          <div className="bg-[#282828] p-4 rounded-lg border border-[#333]">
            <p className="text-[#b3b3b3] text-sm">22. All Total Line (SKU)</p>
            <p className="text-white font-bold text-2xl">{productAndDistributionMetrics.skuTotals.allTotalLines}</p>
            <p className="text-[#b3b3b3] text-xs">Distinct SKUs</p>
          </div>

          {/* 23. Distributor New & Terminated */}
          <div className="bg-[#282828] p-4 rounded-lg border border-[#333]">
            <p className="text-[#b3b3b3] text-sm">23. Distributor New & Terminated</p>
            <p className="text-white font-bold text-2xl">{productAndDistributionMetrics.distributorChanges.new} / {productAndDistributionMetrics.distributorChanges.terminated}</p>
            <p className="text-[#b3b3b3] text-xs">New / Terminated</p>
          </div>

          {/* 24. Line of Product MSS */}
          <div className="bg-[#282828] p-4 rounded-lg border border-[#333]">
            <p className="text-[#b3b3b3] text-sm">24. Line of Product MSS</p>
            <p className="text-white font-bold text-2xl">{productAndDistributionMetrics.productMSS.lines}</p>
            <p className="text-[#b3b3b3] text-xs">Must Stock List lines</p>
          </div>

          {/* 25. At Risk (Outlet tidak bertransaksi) */}
          <div className="bg-[#282828] p-4 rounded-lg border border-[#333]">
            <p className="text-[#b3b3b3] text-sm">25. At Risk (Outlet tidak bertransaksi)</p>
            <p className="text-white font-bold text-2xl">{productAndDistributionMetrics.atRiskOutlets.count}</p>
            <p className="text-[#b3b3b3] text-xs">{productAndDistributionMetrics.atRiskOutlets.percentage}% of outlets</p>
          </div>

          {/* 26. RO Top Pareto (GT and MT) */}
          <div className="bg-[#282828] p-4 rounded-lg border border-[#333]">
            <p className="text-[#b3b3b3] text-sm">26. RO Top Pareto (GT and MT)</p>
            <p className="text-white font-bold text-lg">GT: Top {productAndDistributionMetrics.paretoRoGtMt.gt.topPercentOutlets}% → {productAndDistributionMetrics.paretoRoGtMt.gt.contributionPercent}% sales</p>
            <p className="text-white font-bold text-lg">MT: Top {productAndDistributionMetrics.paretoRoGtMt.mt.topPercentOutlets}% → {productAndDistributionMetrics.paretoRoGtMt.mt.contributionPercent}% sales</p>
            <p className="text-[#b3b3b3] text-xs">Contribution from top RO outlets</p>
          </div>

          {/* 27. Sales by SKU (Top 30 / Bottom 30) */}
          <div className="bg-[#282828] p-4 rounded-lg border border-[#333]">
            <p className="text-[#b3b3b3] text-sm">27. Sales by SKU (Top 30 / Bottom 30)</p>
            <p className="text-white font-bold text-2xl">Top {productAndDistributionMetrics.salesBySku.topCount} / Bottom {productAndDistributionMetrics.salesBySku.bottomCount}</p>
            <p className="text-[#b3b3b3] text-xs">Top sample: {productAndDistributionMetrics.salesBySku.topSample.slice(0,3).map(s => s.sku).join(', ')}</p>
            <p className="text-[#b3b3b3] text-xs">Bottom sample: {productAndDistributionMetrics.salesBySku.bottomSample.slice(0,3).map(s => s.sku).join(', ')}</p>
          </div>

          {/* 28. RO No Transaction by SKU/Channel */}
          <div className="bg-[#282828] p-4 rounded-lg border border-[#333]">
            <p className="text-[#b3b3b3] text-sm">28. RO No Transaction by SKU/Channel</p>
            <p className="text-white font-bold text-lg">GT: {productAndDistributionMetrics.noTransactionBySkuChannel.gt} | MT: {productAndDistributionMetrics.noTransactionBySkuChannel.mt}</p>
            <p className="text-white font-bold text-lg">PF: {productAndDistributionMetrics.noTransactionBySkuChannel.pf} | NPD: {productAndDistributionMetrics.noTransactionBySkuChannel.npd}</p>
            <p className="text-[#b3b3b3] text-xs">SKUs affected: {productAndDistributionMetrics.noTransactionBySkuChannel.skusAffected}</p>
          </div>
          </div>
        )}

        {section22To28View === 'charts' && (
          <div className="mt-6">
            <h4 className="text-lg font-medium text-white mb-4">Charts (22–28)</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* 22. All Total Line (SKU) */}
            <div className="bg-[#282828] p-4 rounded-lg border border-[#333]">
              <p className="text-[#b3b3b3] text-sm mb-2">22. All Total Line (SKU)</p>
              <div className="h-[240px]">
                <BarChart 
                  data={[{ label: 'SKU Lines', value: productAndDistributionMetrics.skuTotals.allTotalLines }]}
                  xLabel="Metric"
                  yLabel="Count"
                  color="#03A9F4"
                />
              </div>
            </div>

            {/* 23. Distributor New & Terminated */}
            <div className="bg-[#282828] p-4 rounded-lg border border-[#333]">
              <p className="text-[#b3b3b3] text-sm mb-2">23. Distributor New & Terminated</p>
              <div className="h-[240px]">
                <BarChart 
                  data={[
                    { label: 'New', value: productAndDistributionMetrics.distributorChanges.new },
                    { label: 'Terminated', value: productAndDistributionMetrics.distributorChanges.terminated }
                  ]}
                  xLabel="Status"
                  yLabel="Distributors"
                  color="#FFC107"
                />
              </div>
            </div>

            {/* 24. Line of Product MSS */}
            <div className="bg-[#282828] p-4 rounded-lg border border-[#333]">
              <p className="text-[#b3b3b3] text-sm mb-2">24. Line of Product MSS</p>
              <div className="h-[240px]">
                <BarChart 
                  data={[{ label: 'MSS Lines', value: productAndDistributionMetrics.productMSS.lines }]}
                  xLabel="Metric"
                  yLabel="Lines"
                  color="#8BC34A"
                />
              </div>
            </div>

            {/* 25. At Risk (Outlet tidak bertransaksi) */}
            <div className="bg-[#282828] p-4 rounded-lg border border-[#333]">
              <p className="text-[#b3b3b3] text-sm mb-2">25. At Risk (Outlet tidak bertransaksi)</p>
              <div className="h-[240px]">
                <PieChart 
                  data={(function(){
                    const count = productAndDistributionMetrics.atRiskOutlets.count;
                    const pct = productAndDistributionMetrics.atRiskOutlets.percentage;
                    const total = Math.round(count / (pct / 100));
                    const safe = Math.max(total - count, 0);
                    return [
                      { label: 'At Risk', value: count },
                      { label: 'Active/OK', value: safe }
                    ];
                  })()}
                />
              </div>
            </div>

            {/* 26. RO Top Pareto (GT and MT) */}
            <div className="bg-[#282828] p-4 rounded-lg border border-[#333]">
              <p className="text-[#b3b3b3] text-sm mb-2">26. RO Top Pareto (GT and MT)</p>
              <div className="h-[240px]">
                <BarChart 
                  data={[
                    { label: `GT Top ${productAndDistributionMetrics.paretoRoGtMt.gt.topPercentOutlets}%`, value: productAndDistributionMetrics.paretoRoGtMt.gt.contributionPercent },
                    { label: `MT Top ${productAndDistributionMetrics.paretoRoGtMt.mt.topPercentOutlets}%`, value: productAndDistributionMetrics.paretoRoGtMt.mt.contributionPercent }
                  ]}
                  xLabel="Segment"
                  yLabel="Contribution (%)"
                  color="#673AB7"
                />
              </div>
            </div>

            {/* 27. Sales by SKU (Top/Bottom count + Top sample) */}
            <div className="bg-[#282828] p-4 rounded-lg border border-[#333]">
              <p className="text-[#b3b3b3] text-sm mb-2">27. Sales by SKU (Top/Bottom)</p>
              <div className="h-[240px]">
                <BarChart 
                  data={[
                    { label: 'Top 30 SKUs', value: productAndDistributionMetrics.salesBySku.topCount },
                    { label: 'Bottom 30 SKUs', value: productAndDistributionMetrics.salesBySku.bottomCount }
                  ]}
                  xLabel="Group"
                  yLabel="Count"
                  color="#E91E63"
                />
              </div>
              <div className="h-[200px] mt-4">
                <BarChart 
                  data={productAndDistributionMetrics.salesBySku.topSample.slice(0,5).map(s => ({ label: s.sku, value: s.sales }))} 
                  xLabel="SKU" 
                  yLabel="Sales" 
                  color="#9C27B0"
                  horizontal={true}
                />
              </div>
            </div>

            {/* 28. RO No Transaction by SKU/Channel */}
            <div className="bg-[#282828] p-4 rounded-lg border border-[#333]">
              <p className="text-[#b3b3b3] text-sm mb-2">28. RO No Transaction by SKU/Channel</p>
              <div className="h-[240px]">
                <BarChart 
                  data={[
                    { label: 'GT', value: productAndDistributionMetrics.noTransactionBySkuChannel.gt },
                    { label: 'MT', value: productAndDistributionMetrics.noTransactionBySkuChannel.mt },
                    { label: 'PF', value: productAndDistributionMetrics.noTransactionBySkuChannel.pf },
                    { label: 'NPD', value: productAndDistributionMetrics.noTransactionBySkuChannel.npd }
                  ]}
                  xLabel="Channel/Type"
                  yLabel="RO No Transaction"
                  color="#00BCD4"
                />
              </div>
            </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SalesReportDashboard;