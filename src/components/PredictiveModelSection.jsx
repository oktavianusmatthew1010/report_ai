import React from 'react';
import BarChart from './BarChart';
import PieChart from './PieChart';
import { salesChannelData } from '../data/analysisData';

const SalesChannelSection = () => {
  return (
    <div>
      <h2 className="text-3xl font-bold mb-8 text-white">Sales Channel Performance</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <div className="bg-[#181818] p-6 rounded-lg shadow-lg">
          <h3 className="text-xl font-bold mb-4 text-white">Channel Comparison</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-[#333]">
                  <th className="py-2 px-4 text-[#b3b3b3]">Channel</th>
                  <th className="py-2 px-4 text-[#b3b3b3]">Revenue ($)</th>
                  <th className="py-2 px-4 text-[#b3b3b3]">Transactions</th>
                  <th className="py-2 px-4 text-[#b3b3b3]">Avg Order ($)</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[#333]">
                  <td className="py-2 px-4 text-white">Store Sales</td>
                  <td className="py-2 px-4 text-[#E91E63] font-medium">68,420.50</td>
                  <td className="py-2 px-4">1,087</td>
                  <td className="py-2 px-4">62.94</td>
                </tr>
                <tr className="border-b border-[#333]">
                  <td className="py-2 px-4 text-white">Online Sales</td>
                  <td className="py-2 px-4 text-[#E91E63] font-medium">31,580.25</td>
                  <td className="py-2 px-4">413</td>
                  <td className="py-2 px-4">76.46</td>
                </tr>
                <tr className="border-b border-[#333] bg-[#282828]">
                  <td className="py-2 px-4 text-white font-bold">Total</td>
                  <td className="py-2 px-4 text-[#E91E63] font-bold">100,000.75</td>
                  <td className="py-2 px-4 font-bold">1,500</td>
                  <td className="py-2 px-4 font-bold">66.67</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-[#181818] p-6 rounded-lg shadow-lg">
          <h3 className="text-xl font-bold mb-4 text-white">Sales Distribution</h3>
          <div className="h-[300px]">
            <PieChart data={salesChannelData.channelDistribution} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <div className="bg-[#181818] p-6 rounded-lg shadow-lg">
          <h3 className="text-xl font-bold mb-4 text-white">Customer Demographics</h3>
          <div className="h-[250px]">
            <BarChart 
              data={salesChannelData.customerDemographics} 
              xLabel="Age Group" 
              yLabel="Percentage (%)" 
              color="#E91E63"
            />
          </div>
        </div>

        <div className="bg-[#181818] p-6 rounded-lg shadow-lg">
          <h3 className="text-xl font-bold mb-4 text-white">Top Performing Stores</h3>
          <div className="h-[250px]">
            <BarChart 
              data={salesChannelData.topStores} 
              xLabel="Store Location" 
              yLabel="Revenue (K$)" 
              color="#E91E63"
              horizontal={true}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-[#181818] p-6 rounded-lg shadow-lg">
          <h3 className="text-xl font-bold mb-4 text-white">Channel Insights</h3>
          <div className="space-y-4">
            <div className="bg-[#282828] p-4 rounded-lg">
              <h4 className="font-medium text-[#E91E63] mb-2">🏪 In-Store Performance</h4>
              <ul className="text-[#b3b3b3] space-y-1 text-sm">
                <li>• 72.5% of total sales volume</li>
                <li>• Lower average order value ($62.94)</li>
                <li>• Higher transaction frequency</li>
                <li>• Impulse purchases and browsing behavior</li>
              </ul>
            </div>
            <div className="bg-[#282828] p-4 rounded-lg">
              <h4 className="font-medium text-[#E91E63] mb-2">💻 Online Performance</h4>
              <ul className="text-[#b3b3b3] space-y-1 text-sm">
                <li>• 27.5% of total sales volume</li>
                <li>• Higher average order value ($76.46)</li>
                <li>• More deliberate purchasing decisions</li>
                <li>• Growing channel with potential</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-[#181818] p-6 rounded-lg shadow-lg">
          <h3 className="text-xl font-bold mb-4 text-white">Strategic Recommendations</h3>
          <ol className="list-decimal pl-5 space-y-3 text-[#b3b3b3]">
            <li><span className="text-white font-medium">Expand Online Presence:</span> Invest in e-commerce platform and digital marketing</li>
            <li><span className="text-white font-medium">Store Optimization:</span> Focus on high-performing locations like Dallas and Seattle</li>
            <li><span className="text-white font-medium">Target Demographics:</span> Develop campaigns for 26-45 age group (52.5% of customers)</li>
            <li><span className="text-white font-medium">Cross-Channel Strategy:</span> Implement buy-online-pickup-in-store options</li>
            <li><span className="text-white font-medium">Loyalty Programs:</span> Encourage higher order values across all channels</li>
          </ol>
        </div>
      </div>

      <div className="bg-gradient-to-r from-[#E91E63] to-[#F06292] p-6 rounded-lg shadow-lg mt-8">
        <h3 className="text-xl font-bold mb-2 text-white">Key Finding</h3>
        <p className="text-white font-medium text-lg">Online customers spend 21% more per order than in-store customers, indicating higher engagement and purchase intent in digital channels.</p>
      </div>
    </div>
  );
};

export default SalesChannelSection;