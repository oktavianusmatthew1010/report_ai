// Beauty Company Analytics Data
// Based on the cosmetics sales and customer data

export const productPerformanceData = {
  salesByCategory: [
    { label: "Perfume", value: 485 },
    { label: "Lipstick", value: 512 },
    { label: "Lotion", value: 503 }
  ],
  topBrands: [
    { label: "Pure Essence", value: 145 },
    { label: "Golden Hour", value: 132 },
    { label: "Glamour Co", value: 128 },
    { label: "Radiant Touch", value: 118 },
    { label: "Velvet Beauty", value: 102 },
    { label: "Others", value: 875 }
  ],
  performanceMetrics: {
    avgRevenue: {
      "Perfume": 89.45,
      "Lipstick": 31.28,
      "Lotion": 28.95,
      "Overall Average": 49.89
    },
    avgRating: {
      "Perfume": 3.92,
      "Lipstick": 3.85,
      "Lotion": 3.78,
      "Overall Average": 3.85
    },
    avgPrice: {
      "Perfume": 95.25,
      "Lipstick": 32.15,
      "Lotion": 29.80,
      "Overall Average": 52.40
    },
    returnRate: {
      "Perfume": 8.2,
      "Lipstick": 12.5,
      "Lotion": 15.3,
      "Overall Average": 12.0
    }
  }
};

export const salesChannelData = {
  channelPerformance: [
    { model: "Store Sales", revenue: 68420.50, transactions: 1087, avgOrder: 62.94 },
    { model: "Online Sales", revenue: 31580.25, transactions: 413, avgOrder: 76.46 },
    { model: "Total Performance", revenue: 100000.75, transactions: 1500, avgOrder: 66.67 }
  ],
  channelDistribution: [
    { label: "In-Store Sales", value: 72.5 },
    { label: "Online Sales", value: 27.5 }
  ],
  customerDemographics: [
    { label: "18-25", value: 18.2 },
    { label: "26-35", value: 28.4 },
    { label: "36-45", value: 24.1 },
    { label: "46-55", value: 19.8 },
    { label: "56+", value: 9.5 }
  ],
  topStores: [
    { label: "Fast Market (Dallas)", value: 89.5 },
    { label: "Quick Store (Seattle)", value: 76.2 },
    { label: "Express Store (Austin)", value: 68.9 },
    { label: "Metro Shop (Fort Worth)", value: 62.4 }
  ]
};

export const temporalTrendsData = {
  monthlySales: [
    { label: "Jan", value: 8245 },
    { label: "Feb", value: 7892 },
    { label: "Mar", value: 8756 },
    { label: "Apr", value: 9123 },
    { label: "May", value: 8934 },
    { label: "Jun", value: 7654 },
    { label: "Jul", value: 7321 },
    { label: "Aug", value: 7889 },
    { label: "Sep", value: 8567 },
    { label: "Oct", value: 9234 },
    { label: "Nov", value: 10456 },
    { label: "Dec", value: 11234 }
  ],
  yearlyGrowth: [
    { label: "2020", value: 85432 },
    { label: "2021", value: 92156 },
    { label: "2022", value: 98743 },
    { label: "2023", value: 105234 },
    { label: "2024", value: 112890 }
  ],
  seasonalTrends: [
    { label: "Q1 (Jan-Mar)", value: 24893 },
    { label: "Q2 (Apr-Jun)", value: 25711 },
    { label: "Q3 (Jul-Sep)", value: 23777 },
    { label: "Q4 (Oct-Dec)", value: 30924 }
  ],
  onlineGrowth: [
    { label: "2020", value: 15.2 },
    { label: "2021", value: 18.7 },
    { label: "2022", value: 22.4 },
    { label: "2023", value: 25.8 },
    { label: "2024", value: 27.5 }
  ]
};