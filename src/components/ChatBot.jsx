import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, Send, X, Download, Filter, BarChart3 } from 'lucide-react';
import { chatbotResponses, salesReportingData } from '../data/reportingData';
import { fetchInterestOverTime, autoDetectCompetitors, autoDetectMarketplaceCompetitors } from '../utils/trendsProvider';
import ReportDisplay from './ReportDisplay';

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      type: 'bot',
      content: 'Halo! Saya asisten laporan PT Cybermax Indonesia. Saya dapat membantu Anda dengan data penjualan, target, outlet, dan analisis brand. Tanyakan "show me sales by brand" untuk melihat laporan visual!',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [currentReport, setCurrentReport] = useState(null);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const generateReport = (query) => {
    const message = query.toLowerCase();
    const op = salesReportingData.operationalMetrics;

    // Operational Metrics (12–21) by number or keywords
    const numberMatch = message.match(/\b(12|13|14|15|16|17|18|19|20|21)\b/);
    // Combined Operational Metrics when user asks broadly
    if (!numberMatch && message.includes('operational') && message.includes('metrics')) {
      return {
        title: 'Operational Metrics Summary (12–21)',
        summary: `Ringkasan operasional: AO MTD ${op.ao.mtdAll} vs L3M AVG ${op.ao.l3mAvgAll}; Salesman Exc ${op.salesman.exc.count}, Mix ${op.salesman.mix.count}, Exc+Mix ${op.salesman.excMix.count}; Active STAR Exc ${op.salesman.exc.activeStar}, Mix ${op.salesman.mix.activeStar}, Exc+Mix ${op.salesman.excMix.activeStar}; Effective Calls (STAR) ${op.effectiveCalls.excMixStar.toLocaleString()}, Avg EC/Salesman ${op.effectiveCalls.avgPerSalesmanStar}; Total Qty ${op.totalQtyAll.toLocaleString()}.`,
        charts: [
          {
            chartType: 'bar',
            chartTitle: 'AO: MTD vs L3M AVG',
            chartData: [
              { label: 'MTD AO', value: op.ao.mtdAll },
              { label: 'L3M AVG AO', value: op.ao.l3mAvgAll }
            ],
            xLabel: 'Metric',
            yLabel: 'Outlets',
            color: '#FF9800'
          },
          {
            chartType: 'bar',
            chartTitle: 'Salesmen Count by Type',
            chartData: [
              { label: 'Exclusive', value: op.salesman.exc.count },
              { label: 'Mix', value: op.salesman.mix.count },
              { label: 'Exc+Mix', value: op.salesman.excMix.count }
            ],
            xLabel: 'Type',
            yLabel: 'Salesmen',
            color: '#03A9F4'
          },
          {
            chartType: 'bar',
            chartTitle: 'Active STAR Salesmen by Type',
            chartData: [
              { label: 'Exclusive Active', value: op.salesman.exc.activeStar },
              { label: 'Mix Active', value: op.salesman.mix.activeStar },
              { label: 'Exc+Mix Active', value: op.salesman.excMix.activeStar }
            ],
            xLabel: 'Type',
            yLabel: 'Active STAR',
            color: '#8BC34A'
          },
          {
            chartType: 'bar',
            chartTitle: 'Effective Calls (STAR)',
            chartData: [ { label: 'Total EC (STAR)', value: op.effectiveCalls.excMixStar } ],
            xLabel: 'Metric',
            yLabel: 'Calls',
            color: '#673AB7'
          },
          {
            chartType: 'bar',
            chartTitle: 'Avg EC per Salesman (STAR)',
            chartData: [ { label: 'Avg EC/Salesman', value: op.effectiveCalls.avgPerSalesmanStar } ],
            xLabel: 'Metric',
            yLabel: 'Calls',
            color: '#9C27B0'
          },
          {
            chartType: 'bar',
            chartTitle: 'All Total Qty',
            chartData: [ { label: 'Total Qty', value: op.totalQtyAll } ],
            xLabel: 'Metric',
            yLabel: 'Units',
            color: '#E91E63'
          }
        ],
        metrics: [
          { label: 'MTD AO', value: op.ao.mtdAll },
          { label: 'L3M AVG AO', value: op.ao.l3mAvgAll },
          { label: 'Exclusive Salesmen', value: op.salesman.exc.count },
          { label: 'Mix Salesmen', value: op.salesman.mix.count },
          { label: 'Exc+Mix Salesmen', value: op.salesman.excMix.count },
          { label: 'Total EC (STAR)', value: op.effectiveCalls.excMixStar.toLocaleString() },
          { label: 'Avg EC/Salesman (STAR)', value: op.effectiveCalls.avgPerSalesmanStar },
          { label: 'Total Qty All', value: op.totalQtyAll.toLocaleString() }
        ],
        insights: [
          'AO MTD berada sedikit di atas L3M AVG, stabilitas aktivasi outlet terjaga',
          'Komposisi salesmen seimbang dengan dominasi Exc+Mix, mendukung jangkauan kanal yang lebih luas',
          'Effective Calls STAR cukup tinggi; fokus peningkatan kualitas call untuk menaikkan Avg EC/Salesman'
        ]
      };
    }

    if (
      numberMatch ||
      (message.includes('operational') && (message.includes('metrics') || message.includes('salesman') || message.includes('ec'))) ||
      (message.includes('mtd') && message.includes('l3m') && message.includes('ao')) ||
      (message.includes('salesman') && message.includes('count')) ||
      (message.includes('active') && message.includes('star')) ||
      message.includes('effective call') ||
      (message.includes('avg') && message.includes('ec')) ||
      (message.includes('total') && message.includes('qty'))
    ) {
      const num = numberMatch ? parseInt(numberMatch[1], 10) : null;
      const buildReport = (n) => {
        switch (n) {
          case 12:
            return {
              title: '12. AO: MTD vs L3M AVG',
              summary: `Perbandingan AO: MTD ${op.ao.mtdAll} vs L3M AVG ${op.ao.l3mAvgAll}.`,
              chartType: 'bar',
              chartTitle: 'AO: MTD vs L3M AVG',
              chartData: [
                { label: 'MTD AO', value: op.ao.mtdAll },
                { label: 'L3M AVG AO', value: op.ao.l3mAvgAll }
              ],
              xLabel: 'Metric',
              yLabel: 'Outlets',
              color: '#FF9800',
              metrics: [
                { label: 'MTD Active Outlets', value: op.ao.mtdAll },
                { label: 'L3M AVG Active Outlets', value: op.ao.l3mAvgAll }
              ]
            };
          case 13:
            return {
              title: '13. Salesmen Count by Type (Exc/Mix/Exc+Mix)',
              summary: `Jumlah salesman: Exclusive ${op.salesman.exc.count}, Mix ${op.salesman.mix.count}, Exc+Mix ${op.salesman.excMix.count}.`,
              chartType: 'bar',
              chartTitle: 'Salesmen Count by Type',
              chartData: [
                { label: 'Exclusive', value: op.salesman.exc.count },
                { label: 'Mix', value: op.salesman.mix.count },
                { label: 'Exc+Mix', value: op.salesman.excMix.count }
              ],
              xLabel: 'Type',
              yLabel: 'Salesmen',
              color: '#03A9F4'
            };
          case 14:
            return {
              title: '14. Exc+Mix Active Salesman (STAR)',
              summary: `Salesman Active (STAR) untuk Exc+Mix: ${op.salesman.excMix.activeStar}.`,
              chartType: 'bar',
              chartTitle: 'Exc+Mix Active STAR',
              chartData: [ { label: 'Exc+Mix Active STAR', value: op.salesman.excMix.activeStar } ],
              xLabel: 'Metric',
              yLabel: 'Salesmen',
              color: '#8BC34A'
            };
          case 15:
            return {
              title: '15. Exclusive Salesman Count',
              summary: `Jumlah salesman Exclusive: ${op.salesman.exc.count}.`,
              chartType: 'bar',
              chartTitle: 'Exclusive Salesman Count',
              chartData: [ { label: 'Exclusive', value: op.salesman.exc.count } ],
              xLabel: 'Type',
              yLabel: 'Salesmen',
              color: '#2196F3'
            };
          case 16:
            return {
              title: '16. Exclusive Active Salesman (STAR)',
              summary: `Salesman Exclusive Active (STAR): ${op.salesman.exc.activeStar}.`,
              chartType: 'bar',
              chartTitle: 'Exclusive Active STAR',
              chartData: [ { label: 'Exclusive Active STAR', value: op.salesman.exc.activeStar } ],
              xLabel: 'Metric',
              yLabel: 'Salesmen',
              color: '#4CAF50'
            };
          case 17:
            return {
              title: '17. Mix Salesman Count',
              summary: `Jumlah salesman Mix: ${op.salesman.mix.count}.`,
              chartType: 'bar',
              chartTitle: 'Mix Salesman Count',
              chartData: [ { label: 'Mix', value: op.salesman.mix.count } ],
              xLabel: 'Type',
              yLabel: 'Salesmen',
              color: '#00BCD4'
            };
          case 18:
            return {
              title: '18. Mix Active Salesman (STAR)',
              summary: `Salesman Mix Active (STAR): ${op.salesman.mix.activeStar}.`,
              chartType: 'bar',
              chartTitle: 'Mix Active STAR',
              chartData: [ { label: 'Mix Active STAR', value: op.salesman.mix.activeStar } ],
              xLabel: 'Metric',
              yLabel: 'Salesmen',
              color: '#8BC34A'
            };
          case 19:
            return {
              title: '19. Effective Calls (STAR) – Exc+Mix',
              summary: `Total Effective Calls (STAR) untuk Exc+Mix: ${op.effectiveCalls.excMixStar.toLocaleString()}.`,
              chartType: 'bar',
              chartTitle: 'Effective Calls (STAR)',
              chartData: [ { label: 'Total EC', value: op.effectiveCalls.excMixStar } ],
              xLabel: 'Metric',
              yLabel: 'Calls',
              color: '#673AB7'
            };
          case 20:
            return {
              title: '20. AVG EC / Salesman (STAR) – Exc+Mix',
              summary: `Rata-rata EC per Salesman (STAR): ${op.effectiveCalls.avgPerSalesmanStar}.`,
              chartType: 'bar',
              chartTitle: 'AVG EC per Salesman (STAR)',
              chartData: [ { label: 'Avg EC/Salesman', value: op.effectiveCalls.avgPerSalesmanStar } ],
              xLabel: 'Metric',
              yLabel: 'Calls',
              color: '#9C27B0'
            };
          case 21:
            return {
              title: '21. All Total Qty',
              summary: `Total Qty All: ${op.totalQtyAll.toLocaleString()}.`,
              chartType: 'bar',
              chartTitle: 'All Total Qty',
              chartData: [ { label: 'Total Qty', value: op.totalQtyAll } ],
              xLabel: 'Metric',
              yLabel: 'Units',
              color: '#E91E63'
            };
          default:
            return null;
        }
      };

      // If specific number is matched, build that report; otherwise default to 12
      return buildReport(num ?? 12);
    }
    
    // Target Achievement Gauge Report
    if (message.includes('target') || message.includes('achievement')) {
      const target = salesReportingData.targetTm;
      const statusText = target.status === 'exceeded' ? 'exceeded' : 'below target';
      return {
        title: 'Target Achievement Report',
        summary: `Target bulan ini Rp ${target.monthly.toLocaleString('id-ID')}. Realisasi Rp ${target.achieved.toLocaleString('id-ID')} (${target.percentage}%) — ${statusText} sebesar Rp ${Math.abs(target.variance).toLocaleString('id-ID')}.`,
        chartType: 'gauge',
        chartTitle: 'Target Achievement',
        chartData: { value: target.percentage },
        min: 0,
        max: 120,
        yLabel: 'Achievement (%)',
        color: '#4CAF50',
        metrics: [
          { label: 'Monthly Target', value: `Rp ${target.monthly.toLocaleString('id-ID')}` },
          { label: 'Achieved', value: `Rp ${target.achieved.toLocaleString('id-ID')}` },
          { label: 'Variance', value: `Rp ${Math.abs(target.variance).toLocaleString('id-ID')}`, change: statusText }
        ],
        insights: [
          `Achievement ${target.percentage}% — ${statusText} by Rp ${Math.abs(target.variance).toLocaleString('id-ID')}`
        ]
      };
    }

    // Brand Performance Report
    if (message.includes('brand') && (message.includes('sales') || message.includes('performance') || message.includes('show'))) {
      const brandData = salesReportingData.brandAnalysis;
      return {
        title: 'Brand Performance Analysis Report',
        summary: `Analisis performa brand menunjukkan Premium brands memimpin dengan 44.2% market share, diikuti Popular brands (38.0%) dan Other brands (17.8%). Premium brands mengalami pertumbuhan positif 8.5%.`,
        chartType: 'pie',
        chartTitle: 'Market Share by Brand Category',
        chartData: [
          { label: 'Premium', value: brandData.premium.share },
          { label: 'Popular', value: brandData.popular.share },
          { label: 'Other', value: brandData.other.share }
        ],
        metrics: [
          { label: 'Premium Sales', value: `Rp ${(brandData.premium.sales / 1000000).toFixed(1)}M`, change: `+${brandData.premium.growth}%` },
          { label: 'Popular Sales', value: `Rp ${(brandData.popular.sales / 1000000).toFixed(1)}M`, change: `${brandData.popular.growth}%` },
          { label: 'Other Sales', value: `Rp ${(brandData.other.sales / 1000000).toFixed(1)}M`, change: `${brandData.other.growth}%` }
        ],
        tableHeaders: ['Brand Category', 'Brands', 'Sales (Million)', 'Market Share', 'Growth'],
        tableData: [
          ['Premium', brandData.premium.brands.join(', '), (brandData.premium.sales / 1000000).toFixed(1), `${brandData.premium.share}%`, `+${brandData.premium.growth}%`],
          ['Popular', brandData.popular.brands.join(', '), (brandData.popular.sales / 1000000).toFixed(1), `${brandData.popular.share}%`, `${brandData.popular.growth}%`],
          ['Other', brandData.other.brands.join(', '), (brandData.other.sales / 1000000).toFixed(1), `${brandData.other.share}%`, `${brandData.other.growth}%`]
        ],
        insights: [
          'Premium brands (Wardah, Make Over, Sariayu) menguasai hampir setengah pasar dengan pertumbuhan positif 8.5%',
          'Popular brands mengalami penurunan -2.1%, memerlukan strategi revitalisasi',
          'Peluang ekspansi di kategori Other brands yang masih memiliki potensi pertumbuhan'
        ]
      };
    }

    // Outlet Performance Report
    if (message.includes('outlet') && (message.includes('performance') || message.includes('show') || message.includes('display'))) {
      const outletData = salesReportingData.outletMetrics;
      return {
        title: 'Outlet Management Performance Report',
        summary: `Manajemen outlet menunjukkan 164 Registered Outlets dengan 131 Active Outlets (79.9% activation rate). Target MTD 140 outlets dengan pencapaian 93.6%.`,
        chartType: 'bar',
        chartTitle: 'Outlet Distribution by Classification',
        chartData: [
          { label: 'RO All', value: outletData.registeredOutlets.all },
          { label: 'RO NPD', value: outletData.registeredOutlets.npd },
          { label: 'RO PF', value: outletData.registeredOutlets.pf },
          { label: 'AO All', value: outletData.activeOutlets.all },
          { label: 'AO NPD', value: outletData.activeOutlets.npd },
          { label: 'AO PF', value: outletData.activeOutlets.pf }
        ],
        xLabel: 'Outlet Type',
        yLabel: 'Number of Outlets',
        color: '#4CAF50',
        metrics: [
          { label: 'Registered Outlets', value: outletData.registeredOutlets.all, change: 'Total' },
          { label: 'Active Outlets', value: outletData.activeOutlets.all, change: `${outletData.activeOutlets.activationRate}%` },
          { label: 'MTD Achievement', value: `${outletData.mtdActiveOutlets.achievement}%`, change: `${outletData.mtdActiveOutlets.newActivations} new` }
        ],
        tableHeaders: ['Classification', 'Registered', 'Active', 'Activation Rate'],
        tableData: [
          ['All', outletData.registeredOutlets.all, outletData.activeOutlets.all, `${outletData.activeOutlets.activationRate}%`],
          ['NPD', outletData.registeredOutlets.npd, outletData.activeOutlets.npd, `${((outletData.activeOutlets.npd / outletData.registeredOutlets.npd) * 100).toFixed(1)}%`],
          ['PF', outletData.registeredOutlets.pf, outletData.activeOutlets.pf, `${((outletData.activeOutlets.pf / outletData.registeredOutlets.pf) * 100).toFixed(1)}%`],
          ['Other', outletData.registeredOutlets.other, outletData.activeOutlets.other, `${((outletData.activeOutlets.other / outletData.registeredOutlets.other) * 100).toFixed(1)}%`]
        ],
        insights: [
          'Activation rate 79.9% menunjukkan performa yang baik namun masih ada ruang untuk improvement',
          'PF outlets memiliki activation rate tertinggi, bisa dijadikan benchmark untuk kategori lain',
          'Target MTD 140 outlets belum tercapai, perlu strategi aktivasi tambahan 9 outlets'
        ]
      };
    }

    // Monthly Trend Report
    if (message.includes('monthly') || (message.includes('trend') && !/^\s*trends\s*$/.test(message)) || message.includes('time')) {
      const timeData = salesReportingData.timeSales;
      return {
        title: 'Monthly Sales Trend Analysis Report',
        summary: `Analisis tren bulanan menunjukkan TY MTD Sales Rp 186.4M dengan pertumbuhan 5.2% dibanding LY MTD. L3M average menunjukkan tren peningkatan yang konsisten.`,
        chartType: 'line',
        chartTitle: 'Sales Trend Comparison',
        chartData: [
          { label: 'LY Sales', value: timeData.lySales.total / 1000 },
          { label: 'TY MTD', value: timeData.tyMtdSales.total / 1000 },
          { label: 'LY MTD', value: timeData.lyMtdSales.total / 1000 },
          { label: 'L3M AVG', value: timeData.l3mAvgMtdSales.total / 1000 }
        ],
        xLabel: 'Period',
        yLabel: 'Sales (Thousand Rp)',
        metrics: [
          { label: 'LY Total Sales', value: `Rp ${(timeData.lySales.total / 1000000).toFixed(1)}M`, change: 'Baseline' },
          { label: 'TY MTD Growth', value: `${timeData.tyMtdSales.growth}%`, change: 'vs LY MTD' },
          { label: 'L3M Trend', value: timeData.l3mAvgMtdSales.trend, change: 'Direction' }
        ],
        tableHeaders: ['Period', 'Sales (Million)', 'Transactions', 'Growth %'],
        tableData: [
          ['Last Year', (timeData.lySales.total / 1000000).toFixed(1), timeData.lySales.count.toLocaleString(), `${timeData.lySales.growth}%`],
          ['TY MTD', (timeData.tyMtdSales.total / 1000000).toFixed(1), timeData.tyMtdSales.count.toLocaleString(), `${timeData.tyMtdSales.growth}%`],
          ['LY MTD', (timeData.lyMtdSales.total / 1000000).toFixed(1), timeData.lyMtdSales.count.toLocaleString(), `${timeData.lyMtdSales.growth}%`],
          ['L3M AVG', (timeData.l3mAvgMtdSales.total / 1000000).toFixed(1), timeData.l3mAvgMtdSales.count.toLocaleString(), 'Increasing']
        ],
        insights: [
          'Pertumbuhan positif 5.2% TY MTD vs LY MTD menunjukkan performa yang baik',
          'L3M average trend increasing mengindikasikan momentum positif berkelanjutan',
          'Perlu fokus mempertahankan tren positif untuk mencapai target tahunan'
        ]
      };
    }

    // NPD vs PF Comparison
    if (message.includes('npd') && message.includes('pf') || message.includes('compare')) {
      const salesData = salesReportingData.allSales;
      return {
        title: 'NPD vs PF Sales Comparison Report',
        summary: `Perbandingan NPD vs PF menunjukkan PF products unggul dengan Rp 268.7M (66.89 avg order) vs NPD Rp 247.9M (64.85 avg order). PF memiliki volume transaksi lebih tinggi.`,
        chartType: 'bar',
        chartTitle: 'NPD vs PF Sales Performance',
        chartData: [
          { label: 'NPD Sales', value: salesData.npd.total / 1000 },
          { label: 'PF Sales', value: salesData.pf.total / 1000 },
          { label: 'NPD Transactions', value: salesData.npd.count },
          { label: 'PF Transactions', value: salesData.pf.count }
        ],
        xLabel: 'Product Category',
        yLabel: 'Value (Thousands)',
        color: '#9C27B0',
        metrics: [
          { label: 'NPD Sales', value: `Rp ${(salesData.npd.total / 1000000).toFixed(1)}M`, change: `${salesData.npd.count} transactions` },
          { label: 'PF Sales', value: `Rp ${(salesData.pf.total / 1000000).toFixed(1)}M`, change: `${salesData.pf.count} transactions` },
          { label: 'NPD Avg Order', value: `Rp ${salesData.npd.avgOrder.toFixed(0)}K`, change: 'Per transaction' },
          { label: 'PF Avg Order', value: `Rp ${salesData.pf.avgOrder.toFixed(0)}K`, change: 'Per transaction' }
        ],
        tableHeaders: ['Category', 'Total Sales (M)', 'Transactions', 'Avg Order (K)', 'Market Share'],
        tableData: [
          ['NPD', (salesData.npd.total / 1000000).toFixed(1), salesData.npd.count.toLocaleString(), salesData.npd.avgOrder.toFixed(0), `${((salesData.npd.total / (salesData.npd.total + salesData.pf.total)) * 100).toFixed(1)}%`],
          ['PF', (salesData.pf.total / 1000000).toFixed(1), salesData.pf.count.toLocaleString(), salesData.pf.avgOrder.toFixed(0), `${((salesData.pf.total / (salesData.npd.total + salesData.pf.total)) * 100).toFixed(1)}%`]
        ],
        insights: [
          'PF products mengungguli NPD dalam total sales dan volume transaksi',
          'PF memiliki average order value lebih tinggi (Rp 66.89K vs Rp 64.85K)',
          'Strategi pengembangan NPD perlu diperkuat untuk menyeimbangkan portfolio'
        ]
      };
    }

    // Channel Performance Report
    if (message.includes('channel')) {
      const channelData = salesReportingData.channelAnalysis;
      return {
        title: 'Sales Channel Performance Report',
        summary: `Analisis channel menunjukkan Convenience Store memimpin dengan 30.2% market share, diikuti Online (26.1%) yang mengalami pertumbuhan 15.2%. Total 5 channel aktif melayani pasar.`,
        chartType: 'bar',
        chartTitle: 'Market Share by Sales Channel',
        chartData: Object.entries(channelData).map(([key, data]) => ({
          label: key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase()),
          value: data.share
        })),
        xLabel: 'Sales Channel',
        yLabel: 'Market Share (%)',
        color: '#FF5722',
        metrics: [
          { label: 'Convenience Store', value: `${channelData.convenienceStore.share}%`, change: `${channelData.convenienceStore.outlets} outlets` },
          { label: 'Online Growth', value: `+${channelData.online.growth}%`, change: 'YoY growth' },
          { label: 'Total Channels', value: '5', change: 'Active channels' }
        ],
        tableHeaders: ['Channel', 'Sales (M)', 'Market Share', 'Outlets', 'Growth'],
        tableData: [
          ['Convenience Store', (channelData.convenienceStore.sales / 1000000).toFixed(1), `${channelData.convenienceStore.share}%`, channelData.convenienceStore.outlets || '-', '-'],
          ['Online', (channelData.online.sales / 1000000).toFixed(1), `${channelData.online.share}%`, '-', `+${channelData.online.growth}%`],
          ['Supermarket', (channelData.supermarket.sales / 1000000).toFixed(1), `${channelData.supermarket.share}%`, channelData.supermarket.outlets || '-', '-'],
          ['Pharmacy', (channelData.pharmacy.sales / 1000000).toFixed(1), `${channelData.pharmacy.share}%`, channelData.pharmacy.outlets || '-', '-'],
          ['Department', (channelData.department.sales / 1000000).toFixed(1), `${channelData.department.share}%`, channelData.department.outlets || '-', '-']
        ],
        insights: [
          'Convenience store tetap menjadi channel utama dengan jaringan outlet terluas',
          'Online channel menunjukkan pertumbuhan tertinggi (+15.2%), potensi ekspansi digital',
          'Diversifikasi channel memberikan stabilitas dan jangkauan pasar yang luas'
        ]
      };
    }

    return null;
  };

  // Build a 7-day Google Trends report from series with optional competitors
  const buildWeeklyTrendsReport = (series, mainTerms, competitorTerms = [], geo = 'ID') => {
    const allTerms = Array.from(new Set([...(mainTerms || []), ...(competitorTerms || [])]));
    const arraysAll = allTerms.map((t) => series[t] || []);
    const minLenAll = arraysAll.length ? Math.min(...arraysAll.map((a) => a.length)) : 0;
    const days = Math.min(7, minLenAll);
    const start = Math.max(0, minLenAll - days);
    const labels = arraysAll.length && days > 0 ? arraysAll[0].slice(start).map((x) => x.t) : [];
    const dailyAvg = Array.from({ length: days }).map((_, i) => {
      const idx = start + i;
      const values = arraysAll.map((arr) => arr[idx]?.v ?? 0);
      const avg = values.length ? Math.round(values.reduce((s, v) => s + v, 0) / values.length) : 0;
      return avg;
    });

    const calcWeekly = (terms) => terms.map((t) => {
      const arr = series[t] || [];
      const n = arr.length;
      const last7 = arr.slice(Math.max(0, n - 7));
      const prev7 = arr.slice(Math.max(0, n - 14), Math.max(0, n - 7));
      const weeklyAvg = last7.length ? Math.round(last7.reduce((s, x) => s + x.v, 0) / last7.length) : 0;
      const prevAvg = prev7.length ? Math.round(prev7.reduce((s, x) => s + x.v, 0) / prev7.length) : weeklyAvg;
      const delta = weeklyAvg - prevAvg;
      const last = arr[n - 1]?.v ?? 0;
      return { term: t, weeklyAvg, last, delta };
    });

    const weeklyMain = calcWeekly(mainTerms);
    const weeklyComp = calcWeekly(competitorTerms);

    const leader = weeklyMain.slice().sort((a, b) => b.weeklyAvg - a.weeklyAvg)[0] || { term: '-', weeklyAvg: 0 };
    const momentum = weeklyMain.slice().sort((a, b) => b.delta - a.delta)[0] || { term: '-', delta: 0 };
    const combinedAvg = dailyAvg.length ? Math.round(dailyAvg.reduce((s, v) => s + v, 0) / dailyAvg.length) : 0;

    const charts = [
      {
        chartType: 'line',
        chartTitle: 'Combined Interest (7 days)',
        chartData: labels.map((l, i) => ({ label: l, value: dailyAvg[i] })),
        xLabel: 'Day',
        yLabel: 'Interest',
      },
      {
        chartType: 'bar',
        chartTitle: 'Weekly Average by Brand',
        chartData: weeklyMain.map((w) => ({ label: w.term, value: w.weeklyAvg })),
        xLabel: 'Brand',
        yLabel: 'Avg Interest',
        color: '#E91E63',
        horizontal: false,
      },
    ];

    if (weeklyComp.length) {
      charts.push({
        chartType: 'bar',
        chartTitle: 'Weekly Average — Competitors',
        chartData: weeklyComp.map((w) => ({ label: w.term, value: w.weeklyAvg })),
        xLabel: 'Competitor',
        yLabel: 'Avg Interest',
        color: '#4CAF50',
        horizontal: true,
      });
    }

    return {
      title: 'Weekly Google Trends Report (7 days)',
      summary: `Tinjauan 7 hari: ${leader.term} memimpin dengan rata-rata ${leader.weeklyAvg}. Momentum tertinggi: ${momentum.term} (${momentum.delta >= 0 ? '+' : ''}${momentum.delta}). Geo: ${geo}. Kompetitor ditampilkan: ${competitorTerms.length}.`,
      charts,
      metrics: [
        { label: 'Leader (Weekly Avg)', value: `${leader.term} — ${leader.weeklyAvg}` },
        { label: 'Momentum Change', value: `${momentum.term} — ${momentum.delta >= 0 ? '+' : ''}${momentum.delta}` },
        { label: 'Combined Avg', value: `${combinedAvg}` },
        { label: 'Competitor Count', value: `${competitorTerms.length}` },
      ],
      tableHeaders: ['Brand', 'Weekly Avg', 'Last Value', 'Delta vs Prev Week'],
      tableData: weeklyMain.map((w) => [w.term, w.weeklyAvg, w.last, w.delta >= 0 ? `+${w.delta}` : `${w.delta}`]),
      insights: [
        `${leader.term} memimpin minat minggu ini`,
        `${momentum.term} menunjukkan momentum tertinggi`,
        weeklyComp.length ? 'Kompetitor aktif terdeteksi — pantau performa relatif mingguan' : 'Pertahankan performa brand unggulan dan optimalkan momentum',
      ],
      data: { series, geo, mainTerms, competitorTerms },
    };
  };

  // Build a 7-day Marketplace competitor trends report
  const buildMarketplaceWeeklyReport = (series, byMarketplace = {}, geo = 'ID') => {
    const marketplaces = Object.keys(byMarketplace || {});

    const calcWeekly = (term) => {
      const arr = series[term] || [];
      const n = arr.length;
      const last7 = arr.slice(Math.max(0, n - 7));
      const prev7 = arr.slice(Math.max(0, n - 14), Math.max(0, n - 7));
      const weeklyAvg = last7.length ? Math.round(last7.reduce((s, x) => s + x.v, 0) / last7.length) : 0;
      const prevAvg = prev7.length ? Math.round(prev7.reduce((s, x) => s + x.v, 0) / prev7.length) : weeklyAvg;
      const delta = weeklyAvg - prevAvg;
      const last = arr[n - 1]?.v ?? 0;
      return { term, weeklyAvg, last, delta };
    };

    const mktColors = {
      Tokopedia: '#4CAF50',
      Shopee: '#FF5722',
      Lazada: '#3F51B5',
      Bukalapak: '#9C27B0',
    };

    const charts = [];
    const tableHeaders = ['Marketplace', 'Brand', 'Weekly Avg', 'Last Value', 'Delta vs Prev Week'];
    const tableData = [];
    const metrics = [];

    marketplaces.forEach((mkt) => {
      const brands = (byMarketplace[mkt] || []).map((b) => b.term);
      const stats = brands.map((b) => calcWeekly(b));
      const leader = stats.slice().sort((a, b) => b.weeklyAvg - a.weeklyAvg)[0] || { term: '-', weeklyAvg: 0 };
      charts.push({
        chartType: 'bar',
        chartTitle: `Weekly Avg — ${mkt}`,
        chartData: stats.map((s) => ({ label: s.term, value: s.weeklyAvg })),
        xLabel: 'Brand',
        yLabel: 'Avg Interest',
        color: mktColors[mkt] || '#E91E63',
        horizontal: true,
      });
      stats.forEach((s) => {
        tableData.push([mkt, s.term, s.weeklyAvg, s.last, s.delta >= 0 ? `+${s.delta}` : `${s.delta}`]);
      });
      metrics.push({ label: `Leader — ${mkt}`, value: `${leader.term} — ${leader.weeklyAvg}` });
    });

    const summary = `Analisis marketplace mingguan (${geo}): ${marketplaces.length} marketplace terdeteksi. Pemimpin per marketplace ditampilkan pada Key Metrics.`;

    return {
      title: 'Weekly Marketplace Competitor Trends (7 days)',
      summary,
      charts,
      metrics: [
        ...metrics,
        { label: 'Marketplaces Covered', value: `${marketplaces.length}` },
        { label: 'Total Brands', value: `${tableData.length}` },
      ],
      tableHeaders,
      tableData,
      insights: [
        'Pantau pemimpin per marketplace untuk strategi listing dan promosi',
        'Optimalkan spend di marketplace dengan momentum tertinggi',
        'Konsolidasi brand unggulan untuk meningkatkan share of voice',
      ],
      data: { series, geo, byMarketplace },
    };
  };

  const generateResponse = (userMessage) => {
    const message = userMessage.toLowerCase();
    
    // Check if user wants a visual report
    const report = generateReport(userMessage);
    if (report) {
      setCurrentReport(report);
      return `Laporan visual "${report.title}" telah dibuat! Klik tombol chart di samping pesan ini untuk melihat analisis lengkap dengan grafik dan insights.`;
    }
    
    // Check for specific data requests
    if (message.includes('sales') && message.includes('total')) {
      return `Total penjualan tahun ini: Rp ${salesReportingData.allSales.all.total.toLocaleString('id-ID')} dari ${salesReportingData.allSales.all.count.toLocaleString('id-ID')} transaksi.\n\n• NPD: Rp ${salesReportingData.allSales.npd.total.toLocaleString('id-ID')}\n• PF: Rp ${salesReportingData.allSales.pf.total.toLocaleString('id-ID')}\n\nKetik "show me sales by brand" untuk melihat laporan visual!`;
    }
    
    if (message.includes('target')) {
      const target = salesReportingData.targetTm;
      return `Target bulan ini: Rp ${target.monthly.toLocaleString('id-ID')}\nTercapai: Rp ${target.achieved.toLocaleString('id-ID')} (${target.percentage}%)\nStatus: ${target.status === 'exceeded' ? 'Melebihi target' : 'Belum tercapai'} dengan selisih Rp ${Math.abs(target.variance).toLocaleString('id-ID')}\n\nKetik "generate monthly trend report" untuk analisis visual!`;
    }
    
    if (message.includes('outlet')) {
      const outlets = salesReportingData.outletMetrics;
      return `Outlet Management:\n• Registered Outlets: ${outlets.registeredOutlets.all} (NPD: ${outlets.registeredOutlets.npd}, PF: ${outlets.registeredOutlets.pf})\n• Active Outlets: ${outlets.activeOutlets.all} (${outlets.activeOutlets.activationRate}% activation rate)\n• MTD Target: ${outlets.mtdActiveOutlets.target}, Achieved: ${outlets.mtdActiveOutlets.current}\n\nKetik "display outlet performance" untuk laporan lengkap!`;
    }
    
    if (message.includes('brand')) {
      const brands = salesReportingData.brandAnalysis;
      return `Analisis Brand:\n• Premium (${brands.premium.share}%): ${brands.premium.brands.join(', ')}\n• Popular (${brands.popular.share}%): ${brands.popular.brands.join(', ')}\n• Growth: Premium +${brands.premium.growth}%, Popular ${brands.popular.growth}%\n\nKetik "show me sales by brand" untuk visualisasi lengkap!`;
    }
    
    if (message.includes('channel')) {
      const channels = salesReportingData.channelAnalysis;
      return `Performance Channel:\n• Convenience Store: ${channels.convenienceStore.share}% (${channels.convenienceStore.outlets} outlets)\n• Online: ${channels.online.share}% (+${channels.online.growth}% growth)\n• Supermarket: ${channels.supermarket.share}% (${channels.supermarket.outlets} outlets)\n\nKetik "show channel performance" untuk laporan detail!`;
    }
    
    if (message.includes('top product')) {
      const topProducts = salesReportingData.allSales.topProducts;
      return `Top 5 Products:\n${topProducts.map((product, index) => 
        `${index + 1}. ${product.name} - Rp ${product.sales.toLocaleString('id-ID')} (${product.type})`
      ).join('\n')}\n\nKetik "compare NPD vs PF" untuk analisis produk lengkap!`;
    }
    
    // Fallback to keyword matching
    for (const response of chatbotResponses.salesQueries) {
      if (response.keywords.some(keyword => message.includes(keyword))) {
        return response.response;
      }
    }
    
    return `${chatbotResponses.defaultResponse}\n\n📊 Coba tanyakan:\n• "show me sales by brand"\n• "display outlet performance"\n• "generate monthly trend report"\n• "compare NPD vs PF sales"`;
  };

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    const userMessage = {
      type: 'user',
      content: inputMessage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    const lower = inputMessage.trim().toLowerCase();
    const isWeeklyTrendsCommand = lower === 'trends' || (lower.includes('trend') && lower.includes('week'));
    const isWeeklyMarketplaceCommand = lower === 'trends marketplace week' || (lower.includes('trend') && lower.includes('marketplace') && lower.includes('week'));

    if (isWeeklyMarketplaceCommand) {
      const baseTerms = ['Vitalis', 'Romano', 'Sumber Ayu'];
      (async () => {
        try {
          // Detect marketplace competitors and fetch series for all involved brands
          const related = await autoDetectMarketplaceCompetitors(baseTerms, 'ID');
          const marketplaces = related?.marketplaces || Object.keys(related?.byMarketplace || {});
          const topTerms = marketplaces.flatMap((mkt) => (related?.byMarketplace?.[mkt] || []).slice(0, 5).map((b) => b.term));
          const allTerms = Array.from(new Set([...baseTerms, ...topTerms]));
          const res = await fetchInterestOverTime(allTerms, 'ID');
          const series = res?.series || Object.fromEntries(allTerms.map((t) => [t, []]));
          const report = buildMarketplaceWeeklyReport(series, related?.byMarketplace || {}, res?.geo || 'ID');
          setCurrentReport(report);
          const botResponse = {
            type: 'bot',
            content: `Laporan visual "${report.title}" telah dibuat! Klik tombol chart untuk melihat analisis marketplace 1 minggu terakhir (Tokopedia, Shopee, Lazada, Bukalapak).`,
            timestamp: new Date(),
            hasReport: true,
          };
          setMessages((prev) => [...prev, botResponse]);
        } catch (e) {
          const botResponse = {
            type: 'bot',
            content: 'Maaf, gagal mengambil data analisis marketplace mingguan.',
            timestamp: new Date(),
            hasReport: false,
          };
          setMessages((prev) => [...prev, botResponse]);
        } finally {
          setIsTyping(false);
        }
      })();
      return;
    }

    if (isWeeklyTrendsCommand) {
      const baseTerms = ['Vitalis', 'Romano', 'Sumber Ayu'];
      (async () => {
        try {
          // Detect competitors and fetch combined series for base + competitors
          const related = await autoDetectCompetitors(baseTerms, 'ID');
          const competitorTerms = (related?.competitors || []).map((c) => c.term).slice(0, 8);
          const allTerms = Array.from(new Set([...baseTerms, ...competitorTerms]));
          const res = await fetchInterestOverTime(allTerms, 'ID');
          const series = res?.series || Object.fromEntries(allTerms.map((t) => [t, []]));
          const report = buildWeeklyTrendsReport(series, baseTerms, competitorTerms, res?.geo || 'ID');
          setCurrentReport(report);
          const botResponse = {
            type: 'bot',
            content: `Laporan visual "${report.title}" telah dibuat! Klik tombol chart untuk melihat analisis 1 minggu terakhir Google Trends beserta kompetitor.`,
            timestamp: new Date(),
            hasReport: true,
          };
          setMessages((prev) => [...prev, botResponse]);
        } catch (e) {
          const botResponse = {
            type: 'bot',
            content: 'Maaf, gagal mengambil data Google Trends untuk 1 minggu terakhir (termasuk kompetitor).',
            timestamp: new Date(),
            hasReport: false,
          };
          setMessages((prev) => [...prev, botResponse]);
        } finally {
          setIsTyping(false);
        }
      })();
      return;
    }

    // Default behavior for other messages
    const generated = generateReport(inputMessage);
    const willGenerateReport = generated !== null;
    if (generated) {
      setCurrentReport(generated);
    }

    setTimeout(() => {
      const botResponse = {
        type: 'bot',
        content: generateResponse(inputMessage),
        timestamp: new Date(),
        hasReport: willGenerateReport,
      };
      setMessages((prev) => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const exportChat = () => {
    const chatContent = messages.map(msg => 
      `[${msg.timestamp.toLocaleTimeString()}] ${msg.type === 'user' ? 'User' : 'Bot'}: ${msg.content}`
    ).join('\n\n');
    
    const blob = new Blob([chatContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sales-report-chat-${new Date().toISOString().split('T')[0]}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const quickQuestions = [
    "show me sales by brand",
    "display outlet performance", 
    "generate monthly trend report",
    "trends",
    "trends marketplace week",
    "compare NPD vs PF sales",
    "show channel performance",
    "operational metrics",
    "target achievement"
  ];

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 bg-[#E91E63] hover:bg-[#C2185B] text-white p-4 rounded-full shadow-lg transition-all duration-300 z-50"
      >
        <MessageCircle size={24} />
      </button>
    );
  }

  return (
    <>
      <div className="fixed bottom-6 right-6 w-96 h-[500px] bg-[#181818] border border-[#333] rounded-lg shadow-2xl z-50 flex flex-col">
        {/* Header */}
        <div className="bg-[#E91E63] text-white p-4 rounded-t-lg flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <MessageCircle size={20} />
            <span className="font-medium">Report Intelligence Assistant</span>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={exportChat}
              className="hover:bg-[#C2185B] p-1 rounded"
              title="Export Chat"
            >
              <Download size={16} />
            </button>
            <button
              onClick={() => setIsOpen(false)}
              className="hover:bg-[#C2185B] p-1 rounded"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] p-3 rounded-lg ${
                  message.type === 'user'
                    ? 'bg-[#E91E63] text-white'
                    : 'bg-[#282828] text-[#b3b3b3] border border-[#333]'
                }`}
              >
                <div className="text-sm whitespace-pre-line">{message.content}</div>
                <div className="flex items-center justify-between mt-2">
                  <div className={`text-xs ${message.type === 'user' ? 'text-pink-100' : 'text-[#666]'}`}>
                    {message.timestamp.toLocaleTimeString()}
                  </div>
                  {message.hasReport && (
                    <button
                      onClick={async () => {
                        const prevUser = messages[index - 1]?.content || '';
                        const lowerPrev = prevUser.trim().toLowerCase();
                        const isWeekly = lowerPrev === 'trends' || (lowerPrev.includes('trend') && lowerPrev.includes('week'));
                        const isWeeklyMarketplace = lowerPrev === 'trends marketplace week' || (lowerPrev.includes('trend') && lowerPrev.includes('marketplace') && lowerPrev.includes('week'));
                        if (isWeekly) {
                          const baseTerms = ['Vitalis', 'Romano', 'Sumber Ayu'];
                          try {
                            const related = await autoDetectCompetitors(baseTerms, 'ID');
                            const competitorTerms = (related?.competitors || []).map((c) => c.term).slice(0, 8);
                            const allTerms = Array.from(new Set([...baseTerms, ...competitorTerms]));
                            const res = await fetchInterestOverTime(allTerms, 'ID');
                            const series = res?.series || Object.fromEntries(allTerms.map((t) => [t, []]));
                            const report = buildWeeklyTrendsReport(series, baseTerms, competitorTerms, res?.geo || 'ID');
                            setCurrentReport(report);
                            return;
                          } catch (e) {
                            // Fall back to generic report generation if weekly regeneration fails
                          }
                        }
                        if (isWeeklyMarketplace) {
                          const baseTerms = ['Vitalis', 'Romano', 'Sumber Ayu'];
                          try {
                            const related = await autoDetectMarketplaceCompetitors(baseTerms, 'ID');
                            const marketplaces = related?.marketplaces || Object.keys(related?.byMarketplace || {});
                            const topTerms = marketplaces.flatMap((mkt) => (related?.byMarketplace?.[mkt] || []).slice(0, 5).map((b) => b.term));
                            const allTerms = Array.from(new Set([...baseTerms, ...topTerms]));
                            const res = await fetchInterestOverTime(allTerms, 'ID');
                            const series = res?.series || Object.fromEntries(allTerms.map((t) => [t, []]));
                            const report = buildMarketplaceWeeklyReport(series, related?.byMarketplace || {}, res?.geo || 'ID');
                            setCurrentReport(report);
                            return;
                          } catch (e) {
                            // Fall back to generic report generation if weekly marketplace regeneration fails
                          }
                        }
                        const report = generateReport(prevUser);
                        if (report) setCurrentReport(report);
                      }}
                      className="ml-2 bg-[#E91E63] hover:bg-[#C2185B] text-white p-1 rounded text-xs flex items-center space-x-1"
                      title="View Report"
                    >
                      <BarChart3 size={12} />
                      <span>View</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
          
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-[#282828] text-[#b3b3b3] p-3 rounded-lg border border-[#333]">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-[#E91E63] rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-[#E91E63] rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-[#E91E63] rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Questions */}
        <div className="p-2 border-t border-[#333]">
          <div className="flex flex-wrap gap-1 mb-2">
            {quickQuestions.map((question, index) => (
              <button
                key={index}
                onClick={() => setInputMessage(question)}
                className="text-xs bg-[#282828] hover:bg-[#333] text-[#b3b3b3] px-2 py-1 rounded border border-[#444] transition-colors"
              >
                {question}
              </button>
            ))}
          </div>
        </div>

        {/* Input */}
        <div className="p-4 border-t border-[#333]">
          <div className="flex space-x-2">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Tanya tentang laporan atau ketik 'show me sales by brand'..."
              className="flex-1 bg-[#282828] border border-[#333] rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-[#E91E63]"
            />
            <button
              onClick={handleSendMessage}
              disabled={!inputMessage.trim()}
              className="bg-[#E91E63] hover:bg-[#C2185B] disabled:bg-[#666] disabled:cursor-not-allowed text-white p-2 rounded-lg transition-colors"
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Report Display Modal */}
      {currentReport && (
        <ReportDisplay 
          report={currentReport} 
          onClose={() => setCurrentReport(null)} 
        />
      )}
    </>
  );
};

export default ChatBot;