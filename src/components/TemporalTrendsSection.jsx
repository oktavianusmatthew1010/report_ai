import React from 'react';
import LineChart from './LineChart';
import BarChart from './BarChart';
import { temporalTrendsData } from '../data/analysisData';

const MarketTrendsSection = () => {
  return (
    <div>
      <h2 className="text-3xl font-bold mb-8 text-white">Market Trends & Growth Analysis</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <div className="bg-[#181818] p-6 rounded-lg shadow-lg">
          <h3 className="text-xl font-bold mb-4 text-white">Monthly Sales Pattern</h3>
          <div className="h-[250px]">
            <LineChart 
              data={temporalTrendsData.monthlySales} 
              xLabel="Month" 
              yLabel="Sales Revenue ($)" 
              color="#E91E63"
            />
          </div>
          <div className="mt-4">
            <div className="flex items-center justify-between bg-[#282828] p-3 rounded-md">
              <span className="text-[#b3b3b3]">Peak season (Q4) vs Low season (Q3)</span>
              <span className="text-[#E91E63] font-bold text-xl">+30.1%</span>
            </div>
          </div>
        </div>

        <div className="bg-[#181818] p-6 rounded-lg shadow-lg">
          <h3 className="text-xl font-bold mb-4 text-white">Yearly Growth Trend</h3>
          <div className="h-[250px]">
            <LineChart 
              data={temporalTrendsData.yearlyGrowth} 
              xLabel="Year" 
              yLabel="Annual Revenue ($)" 
              color="#E91E63"
            />
          </div>
          <div className="mt-4">
            <div className="flex items-center justify-between bg-[#282828] p-3 rounded-md">
              <span className="text-[#b3b3b3]">5-year growth rate (2020-2024)</span>
              <span className="text-[#E91E63] font-bold text-xl">+32.1%</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-[#181818] p-6 rounded-lg shadow-lg">
          <h3 className="text-xl font-bold mb-4 text-white">Seasonal Performance</h3>
          <div className="h-[250px]">
            <BarChart 
              data={temporalTrendsData.seasonalTrends} 
              xLabel="Quarter" 
              yLabel="Revenue ($)" 
              color="#E91E63"
            />
          </div>
          <div className="mt-4">
            <div className="flex items-center justify-between bg-[#282828] p-3 rounded-md">
              <span className="text-[#b3b3b3]">Holiday season boost (Q4)</span>
              <span className="text-[#E91E63] font-bold text-xl">+30.1%</span>
            </div>
          </div>
        </div>

        <div className="bg-[#181818] p-6 rounded-lg shadow-lg">
          <h3 className="text-xl font-bold mb-4 text-white">Online Channel Growth</h3>
          <div className="h-[250px]">
            <LineChart 
              data={temporalTrendsData.onlineGrowth} 
              xLabel="Year" 
              yLabel="Online Sales Share (%)" 
              color="#E91E63"
            />
          </div>
          <div className="mt-4">
            <div className="flex items-center justify-between bg-[#282828] p-3 rounded-md">
              <span className="text-[#b3b3b3]">Digital transformation growth</span>
              <span className="text-[#E91E63] font-bold text-xl">+80.9%</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#181818] p-6 rounded-lg shadow-lg mt-8">
        <h3 className="text-xl font-bold mb-4 text-white">Market Insights & Business Strategy</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#282828] p-4 rounded-lg">
            <h4 className="font-medium text-white mb-2">📈 Growth Opportunities</h4>
            <ul className="text-[#b3b3b3] space-y-2 list-disc pl-5">
              <li>Capitalize on Q4 holiday season</li>
              <li>Expand online presence (growing 80.9%)</li>
              <li>Target gift-giving occasions</li>
              <li>Develop seasonal product lines</li>
            </ul>
          </div>
          <div className="bg-[#282828] p-4 rounded-lg">
            <h4 className="font-medium text-white mb-2">🎯 Marketing Strategy</h4>
            <ul className="text-[#b3b3b3] space-y-2 list-disc pl-5">
              <li>Increase Q3 summer campaigns</li>
              <li>Focus on digital marketing channels</li>
              <li>Seasonal promotions and bundles</li>
              <li>Influencer partnerships for online growth</li>
            </ul>
          </div>
          <div className="bg-[#282828] p-4 rounded-lg">
            <h4 className="font-medium text-white mb-2">📊 Operational Planning</h4>
            <ul className="text-[#b3b3b3] space-y-2 list-disc pl-5">
              <li>Inventory planning for Q4 surge</li>
              <li>Staff scheduling for peak seasons</li>
              <li>Supply chain optimization</li>
              <li>Customer service scaling</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
        <div className="bg-gradient-to-r from-[#E91E63] to-[#F06292] p-6 rounded-lg shadow-lg">
          <h3 className="text-xl font-bold mb-2 text-white">Seasonal Insight</h3>
          <p className="text-white font-medium">Q4 consistently outperforms other quarters by 30%, driven by holiday shopping and gift-giving behavior.</p>
        </div>
        <div className="bg-gradient-to-r from-[#9C27B0] to-[#BA68C8] p-6 rounded-lg shadow-lg">
          <h3 className="text-xl font-bold mb-2 text-white">Digital Growth</h3>
          <p className="text-white font-medium">Online sales share has nearly doubled from 15.2% to 27.5% in just 5 years, indicating strong digital adoption.</p>
        </div>
      </div>
    </div>
  );
};

export default MarketTrendsSection;