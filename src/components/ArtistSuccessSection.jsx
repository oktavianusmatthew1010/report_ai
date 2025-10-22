import React from 'react';
import BarChart from './BarChart';
import PieChart from './PieChart';
import { productPerformanceData } from '../data/analysisData';

const ProductPerformanceSection = () => {
  return (
    <div>
      <h2 className="text-3xl font-bold mb-8 text-white">Product Performance Analysis</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <div className="bg-[#181818] p-6 rounded-lg shadow-lg">
          <h3 className="text-xl font-bold mb-4 text-white">Category Performance Metrics</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-[#333]">
                  <th className="py-2 px-4 text-[#b3b3b3]">Metric</th>
                  <th className="py-2 px-4 text-[#E91E63]">Perfume</th>
                  <th className="py-2 px-4 text-[#E91E63]">Lipstick</th>
                  <th className="py-2 px-4 text-[#E91E63]">Lotion</th>
                  <th className="py-2 px-4 text-[#b3b3b3]">Average</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[#333]">
                  <td className="py-2 px-4">Avg Revenue ($)</td>
                  <td className="py-2 px-4 font-medium">89.45</td>
                  <td className="py-2 px-4 font-medium">31.28</td>
                  <td className="py-2 px-4 font-medium">28.95</td>
                  <td className="py-2 px-4">49.89</td>
                </tr>
                <tr className="border-b border-[#333]">
                  <td className="py-2 px-4">Avg Rating</td>
                  <td className="py-2 px-4 font-medium">3.92</td>
                  <td className="py-2 px-4 font-medium">3.85</td>
                  <td className="py-2 px-4 font-medium">3.78</td>
                  <td className="py-2 px-4">3.85</td>
                </tr>
                <tr className="border-b border-[#333]">
                  <td className="py-2 px-4">Avg Price ($)</td>
                  <td className="py-2 px-4 font-medium">95.25</td>
                  <td className="py-2 px-4 font-medium">32.15</td>
                  <td className="py-2 px-4 font-medium">29.80</td>
                  <td className="py-2 px-4">52.40</td>
                </tr>
                <tr className="border-b border-[#333]">
                  <td className="py-2 px-4">Return Rate (%)</td>
                  <td className="py-2 px-4 font-medium">8.2</td>
                  <td className="py-2 px-4 font-medium">12.5</td>
                  <td className="py-2 px-4 font-medium">15.3</td>
                  <td className="py-2 px-4">12.0</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-[#181818] p-6 rounded-lg shadow-lg">
          <h3 className="text-xl font-bold mb-4 text-white">Sales by Category</h3>
          <div className="h-[250px]">
            <BarChart 
              data={productPerformanceData.salesByCategory} 
              xLabel="Product Category" 
              yLabel="Sales Count" 
              color="#E91E63"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <div className="bg-[#181818] p-6 rounded-lg shadow-lg">
          <h3 className="text-xl font-bold mb-4 text-white">Brand Performance</h3>
          <div className="h-[300px]">
            <PieChart data={productPerformanceData.topBrands} />
          </div>
        </div>

        <div className="bg-[#181818] p-6 rounded-lg shadow-lg">
          <h3 className="text-xl font-bold mb-4 text-white">Category Insights</h3>
          <div className="space-y-4">
            <div className="bg-[#282828] p-4 rounded-lg">
              <h4 className="font-medium text-[#E91E63] mb-2">💄 Perfume Category</h4>
              <ul className="text-[#b3b3b3] space-y-1 text-sm">
                <li>• Highest revenue per sale ($89.45)</li>
                <li>• Best customer satisfaction (3.92/5)</li>
                <li>• Lowest return rate (8.2%)</li>
                <li>• Premium pricing strategy works well</li>
              </ul>
            </div>
            <div className="bg-[#282828] p-4 rounded-lg">
              <h4 className="font-medium text-[#E91E63] mb-2">💋 Lipstick Category</h4>
              <ul className="text-[#b3b3b3] space-y-1 text-sm">
                <li>• Highest sales volume (512 units)</li>
                <li>• Moderate pricing and satisfaction</li>
                <li>• Strong repeat purchase potential</li>
                <li>• Popular across all age groups</li>
              </ul>
            </div>
            <div className="bg-[#282828] p-4 rounded-lg">
              <h4 className="font-medium text-[#E91E63] mb-2">🧴 Lotion Category</h4>
              <ul className="text-[#b3b3b3] space-y-1 text-sm">
                <li>• Most affordable category ($29.80)</li>
                <li>• Highest return rate (15.3%)</li>
                <li>• Opportunity for quality improvement</li>
                <li>• Focus on ingredient transparency</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#181818] p-6 rounded-lg shadow-lg">
        <h3 className="text-xl font-bold mb-4 text-white">Strategic Recommendations</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex items-start">
            <div className="w-10 h-10 rounded-full bg-[#E91E63] flex items-center justify-center mr-3 flex-shrink-0">
              <span className="text-white font-bold">1</span>
            </div>
            <div>
              <h4 className="font-medium text-white">Expand Perfume Line</h4>
              <p className="text-[#b3b3b3]">High revenue and satisfaction indicate strong market demand for premium fragrances</p>
            </div>
          </div>
          <div className="flex items-start">
            <div className="w-10 h-10 rounded-full bg-[#E91E63] flex items-center justify-center mr-3 flex-shrink-0">
              <span className="text-white font-bold">2</span>
            </div>
            <div>
              <h4 className="font-medium text-white">Optimize Lipstick Marketing</h4>
              <p className="text-[#b3b3b3]">Leverage high sales volume with targeted campaigns and seasonal collections</p>
            </div>
          </div>
          <div className="flex items-start">
            <div className="w-10 h-10 rounded-full bg-[#E91E63] flex items-center justify-center mr-3 flex-shrink-0">
              <span className="text-white font-bold">3</span>
            </div>
            <div>
              <h4 className="font-medium text-white">Improve Lotion Quality</h4>
              <p className="text-[#b3b3b3]">Address high return rates through better formulations and customer feedback</p>
            </div>
          </div>
          <div className="flex items-start">
            <div className="w-10 h-10 rounded-full bg-[#E91E63] flex items-center justify-center mr-3 flex-shrink-0">
              <span className="text-white font-bold">4</span>
            </div>
            <div>
              <h4 className="font-medium text-white">Brand Consolidation</h4>
              <p className="text-[#b3b3b3]">Focus marketing efforts on top-performing brands like Pure Essence and Golden Hour</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPerformanceSection;