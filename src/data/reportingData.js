// Enhanced Sales Reporting Data for Indonesian Beauty Company
// Based on comprehensive datasets with NPD/PF classifications and outlet management

export const salesReportingData = {
  // 1. All Sales (All, NPD, PF) - Product TOP
  allSales: {
    all: { total: 646529.00, count: 10841, avgOrder: 59.65 },
    npd: { total: 247856.50, count: 3823, avgOrder: 64.85 },
    pf: { total: 268742.25, count: 4018, avgOrder: 66.89 },
    topProducts: [
      { name: "Vitalis Parfume", sales: 45230.50, type: "NPD" },
      { name: "Sumber Ayu", sales: 38940.25, type: "PF" },
      { name: "Vitalis EAU DE JOIE", sales: 35680.75, type: "All" },
      { name: "Vitalis Body Wash", sales: 32150.00, type: "PF" },
      { name: "Make Over Intense Matte Lip Cream", sales: 28970.50, type: "NPD" }
    ]
  },

  // 2-5. Time-based Sales Analysis
  timeSales: {
    lySales: { total: 671541.70, count: 11250, growth: -3.7 },
    tyMtdSales: { total: 186420.30, count: 3120, growth: 5.2 },
    lyMtdSales: { total: 177235.80, count: 2980, growth: 5.2 },
    l3mAvgMtdSales: { total: 165890.25, count: 2850, trend: "increasing" }
  },

  // 6. Brand-based Analysis (Premium, Popular, Other)
  brandAnalysis: {
    premium: {
      brands: ["Romano", "Vitalis", "Sumber Ayu"],
      sales: 285640.50,
      share: 44.2,
      growth: 8.5
    },
    popular: {
      brands: ["Vitalis", "Sumber Ayu", "Romano"],
      sales: 245890.25,
      share: 38.0,
      growth: -2.1
    },
    other: {
      brands: ["Local Brands", "Others"],
      sales: 114998.25,
      share: 17.8,
      growth: -8.3
    }
  },

  // 7. Channel-based Analysis
  channelAnalysis: {
    convenienceStore: { sales: 195420.50, share: 30.2, outlets: 45 },
    online: { sales: 168750.25, share: 26.1, growth: 15.2 },
    supermarket: { sales: 142380.75, share: 22.0, outlets: 28 },
    pharmacy: { sales: 98650.30, share: 15.3, outlets: 35 },
    department: { sales: 41327.20, share: 6.4, outlets: 12 }
  },

  // 8. Target TM (This Month)
  targetTm: {
    monthly: 180000.00,
    achieved: 186420.30,
    percentage: 103.6,
    variance: 6420.30,
    status: "exceeded"
  },

  // 9-11. Outlet Management
  outletMetrics: {
    registeredOutlets: {
      all: 164,
      npd: 58,
      pf: 72,
      other: 34
    },
    activeOutlets: {
      all: 131,
      npd: 45,
      pf: 58,
      other: 28,
      activationRate: 79.9
    },
    mtdActiveOutlets: {
      current: 131,
      target: 140,
      achievement: 93.6,
      newActivations: 8
    }
  },

  // 12-21. Operational Metrics (Salesman & Effective Calls)
  operationalMetrics: {
    ao: {
      mtdAll: 131,
      l3mAvgAll: 129
    },
    salesman: {
      exc: { count: 24, activeStar: 18 },
      mix: { count: 36, activeStar: 28 },
      excMix: { count: 60, activeStar: 46 }
    },
    effectiveCalls: {
      excMixStar: 1580,
      avgPerSalesmanStar: 34.3
    },
    totalQtyAll: 12540
  },

  // 22-28. Product & Distribution metrics
  productAndDistributionMetrics: {
    // 22. All Total Line (SKU)
    skuTotals: {
      allTotalLines: 340
    },
    // 23. Distributor New & Terminated
    distributorChanges: {
      new: 12,
      terminated: 5
    },
    // 24. Line of Product MSS
    productMSS: {
      lines: 128
    },
    // 25. At Risk (Outlet tidak bertransaksi)
    atRiskOutlets: {
      count: 22,
      percentage: 13.4
    },
    // 26. RO Top Pareto (GT and MT)
    paretoRoGtMt: {
      gt: { topPercentOutlets: 20, contributionPercent: 76 },
      mt: { topPercentOutlets: 20, contributionPercent: 68 }
    },
    // 27. Sales by SKU (Top 30 / Bottom 30)
    salesBySku: {
      topCount: 30,
      bottomCount: 30,
      topSample: [
        { sku: 'SKU-101', sales: 15420 },
        { sku: 'SKU-245', sales: 14210 },
        { sku: 'SKU-330', sales: 13890 },
        { sku: 'SKU-402', sales: 13240 },
        { sku: 'SKU-515', sales: 12980 }
      ],
      bottomSample: [
        { sku: 'SKU-804', sales: 120 },
        { sku: 'SKU-889', sales: 110 },
        { sku: 'SKU-930', sales: 105 },
        { sku: 'SKU-975', sales: 98 },
        { sku: 'SKU-990', sales: 90 }
      ]
    },
    // 28. RO No Transaction by SKU/Channel
    noTransactionBySkuChannel: {
      gt: 32,
      mt: 12,
      pf: 18,
      npd: 27,
      skusAffected: 14
    }
  }
};

export const chatbotResponses = {
  salesQueries: [
    {
      keywords: ["sales", "total", "revenue"],
      response: "Total sales this year: Rp 646,529,000 from 10,841 transactions. NPD products: Rp 247,856,500, PF products: Rp 268,742,250."
    },
    {
      keywords: ["target", "achievement"],
      response: "This month's target: Rp 180,000,000. Achieved: Rp 186,420,300 (103.6% - exceeded by Rp 6,420,300)."
    },
    {
      keywords: ["outlet", "active", "registered"],
      response: "Registered Outlets: 164 total (58 NPD, 72 PF, 34 Other). Active Outlets: 131 (79.9% activation rate)."
    },
    {
      keywords: ["brand", "premium", "popular"],
      response: "Premium brands (44.2% share): Wardah, Make Over, Sariayu. Popular brands (38.0% share): Emina, Pixy, Viva."
    },
    {
      keywords: ["channel", "online", "store"],
      response: "Top channels: Convenience Store (30.2%), Online (26.1%), Supermarket (22.0%), Pharmacy (15.3%)."
    },
    {
      "keywords": ["stock", "inventory", "availability"],
      "response": "Current stock levels: 12,540 units available. Highest stock by brand: Vitalis Premium (4,320 units). Lowest stock by brand: Popular Others (620 units)."
    },
    // {
    //   "keywords": ["forecast", "projection", "future sales"],
    //   "response": "Sales forecast for next month: +8.5% growth vs. current month. Expected top growth channel: Online (+12.0%). Forecasted best performer: Premium category with 9,800 projected units."
    // },
    {
  "keywords": ["forecast", "perfume", "material", "supply", "demand"],
  "response": "Perfume Material 6-Month Forecast:\n- Month 1: 8,200 L ethanol, 1,050 kg essential oils, 420,000 units glass bottles\n- Month 2: 8,600 L ethanol (+5%), 1,120 kg essential oils (+7%), 430,000 bottles (+2%)\n- Month 3: 9,200 L ethanol (+7%), 1,180 kg essential oils (+5%), 445,000 bottles (+3%)\n- Month 4: 8,900 L ethanol (-3%), 1,150 kg essential oils (-2%), 440,000 bottles (-1%)\n- Month 5: 9,800 L ethanol (+10%), 1,240 kg essential oils (+8%), 460,000 bottles (+5%)\n- Month 6: 10,400 L ethanol (+6%), 1,320 kg essential oils (+6%), 475,000 bottles (+3%)\nOverall demand trend: steady growth (~6% monthly), with highest pressure expected on ethanol and essential oils supply due to increased premium fragrance production."
}

  ],
  
  defaultResponse: "I can help you with sales reports, targets, outlet metrics, brand analysis, and channel performance. Try asking about 'total sales', 'target achievement', or 'outlet status'."
};

export const reportTemplates = {
  salesSummary: {
    title: "Sales Performance Summary",
    sections: ["Total Sales", "Product Classification", "Time Comparison", "Target Achievement"]
  },
  brandAnalysis: {
    title: "Brand Performance Analysis",
    sections: ["Premium Brands", "Popular Brands", "Market Share", "Growth Trends"]
  },
  outletReport: {
    title: "Outlet Management Report",
    sections: ["Registered Outlets", "Active Outlets", "Activation Rate", "MTD Performance"]
  },
  channelReport: {
    title: "Channel Performance Report",
    sections: ["Sales by Channel", "Outlet Distribution", "Growth Analysis", "Market Penetration"]
  }
};