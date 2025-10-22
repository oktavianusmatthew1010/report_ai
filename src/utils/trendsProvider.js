// Google Trends provider wrapper
// If you have a backend proxy, set env: VITE_TRENDS_PROXY_URL
// The proxy should return interest-over-time values in the format:
// { series: { 'Vitalis': [{ t: '2024-09-01', v: 22 }, ...], ... }, geo: 'ID' }

function generateDummySeries(label) {
  const base = {
    Vitalis: 35,
    Romano: 40,
    'Sumber Ayu': 28,
  }[label] ?? 30;
  const days = 30;
  const now = new Date();
  return Array.from({ length: days }).map((_, i) => {
    const d = new Date(now.getTime() - (days - i) * 86400000);
    const t = d.toLocaleDateString(undefined, { month: 'short', day: '2-digit' });
    const wave = Math.round(Math.sin(i / 4) * 8);
    const noise = Math.round((Math.random() - 0.5) * 6);
    return { t, v: Math.max(0, Math.min(100, base + wave + noise)) };
  });
}

export async function fetchInterestOverTime(terms = ['Vitalis', 'Romano', 'Sumber Ayu'], geo = 'ID') {
  const proxy = import.meta.env.VITE_TRENDS_PROXY_URL;
  if (proxy) {
    try {
      const url = `${proxy.replace(/\/$/, '')}/trends?terms=${encodeURIComponent(terms.join(','))}&geo=${geo}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error('Trends proxy request failed');
      const json = await res.json();
      return json;
    } catch (e) {
      console.warn('Trends proxy error', e);
    }
  }
  // Fallback dummy data
  const series = Object.fromEntries(terms.map((t) => [t, generateDummySeries(t)]));
  return { series, geo };
}

export function summarizeSeries(series) {
  // Compute last value and average for each term
  const summary = Object.keys(series).map((term) => {
    const arr = series[term] || [];
    const last = arr[arr.length - 1]?.v ?? 0;
    const avg = arr.length ? Math.round(arr.reduce((s, x) => s + x.v, 0) / arr.length) : 0;
    // Simple trend: compare last 7 vs previous 7
    const n = arr.length;
    const recentAvg = n ? Math.round(arr.slice(Math.max(0, n - 7)).reduce((s, x) => s + x.v, 0) / Math.min(7, n)) : 0;
    const prevAvg = n > 7 ? Math.round(arr.slice(Math.max(0, n - 14), n - 7).reduce((s, x) => s + x.v, 0) / Math.min(7, n - 7)) : recentAvg;
    const delta = recentAvg - prevAvg;
    return { term, last, avg, recentAvg, delta };
  });
  summary.sort((a, b) => b.recentAvg - a.recentAvg);
  return summary;
}

// Auto-detect competitor terms (dummy fallback with optional proxy)
// Returns: { competitors: Array<{ term: string, score: number, source: string }>, byBase: Record<base, string[]> }
export async function autoDetectCompetitors(terms = ['Vitalis', 'Romano', 'Sumber Ayu'], geo = 'ID') {
  const proxy = import.meta.env.VITE_TRENDS_PROXY_URL;
  if (proxy) {
    try {
      const url = `${proxy.replace(/\/$/, '')}/trends/related?terms=${encodeURIComponent(terms.join(','))}&geo=${geo}`;
      const res = await fetch(url);
      if (res.ok) {
        const json = await res.json();
        return json; // expect shape compatible with return below
      }
    } catch (e) {
      console.warn('Trends related proxy error', e);
    }
  }
  // Fallback: curated competitor lists for Indonesia market (example)
  const curated = {
    Vitalis: ['Wardah', 'Marina', 'Safi', 'Purbasari', 'Shinzui', 'Citra', 'Lux', 'Viva'],
    Romano: ['Gatsby', 'Nivea Men', 'Axe', 'Old Spice', 'Biore Men', 'Clear Men', 'Makko'],
    'Sumber Ayu': ['Mustika Ratu', 'Herborist', 'Marina', 'Citra', 'Purbasari', 'Shinzui', 'Latulipe'],
  };
  const seen = new Set();
  const competitors = [];
  const byBase = {};
  terms.forEach((base) => {
    const list = curated[base] || ['Dove', 'Sunsilk', 'Lux'];
    byBase[base] = list;
    list.forEach((t, i) => {
      const key = t.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        competitors.push({ term: t, score: Math.max(10, 100 - i * 8), source: 'curated' });
      }
    });
  });
  return { competitors, byBase, geo };
}

// Auto-detect marketplace competitors (dummy fallback with optional proxy)
// Returns: { marketplaces: string[], byMarketplace: Record<marketplace, Array<{ term: string, score: number, storeCount: number, rating: number }>>, geo: string }
export async function autoDetectMarketplaceCompetitors(terms = ['Vitalis', 'Romano', 'Sumber Ayu'], geo = 'ID') {
  const proxy = import.meta.env.VITE_TRENDS_PROXY_URL;
  if (proxy) {
    try {
      const url = `${proxy.replace(/\/$/, '')}/marketplace/competitors?terms=${encodeURIComponent(terms.join(','))}&geo=${geo}`;
      const res = await fetch(url);
      if (res.ok) {
        const json = await res.json();
        return json; // expect shape compatible with return below
      }
    } catch (e) {
      console.warn('Marketplace competitors proxy error', e);
    }
  }

  // Fallback curated marketplace presence (example for Indonesia)
  const marketplaces = ['Tokopedia', 'Shopee', 'Lazada', 'Bukalapak'];
  const curatedPool = {
    Vitalis: ['Wardah', 'Marina', 'Safi', 'Purbasari', 'Shinzui', 'Citra', 'Lux', 'Viva'],
    Romano: ['Gatsby', 'Nivea Men', 'Axe', 'Old Spice', 'Biore Men', 'Clear Men', 'Makko'],
    'Sumber Ayu': ['Mustika Ratu', 'Herborist', 'Marina', 'Citra', 'Purbasari', 'Shinzui', 'Latulipe'],
  };

  // Build a consistent list combining curated competitors across base terms
  const seen = new Set();
  const combined = [];
  terms.forEach((base) => {
    const list = curatedPool[base] || ['Dove', 'Sunsilk', 'Lux'];
    list.forEach((t) => {
      const key = t.toLowerCase();
      if (!seen.has(key)) { seen.add(key); combined.push(t); }
    });
  });
  // Ensure main brands are included for comparison
  const allBrands = Array.from(new Set([...terms, ...combined]));

  // Generate dummy marketplace stats per brand
  const byMarketplace = {};
  marketplaces.forEach((mkt) => {
    const list = allBrands.map((brand, idx) => {
      const base = 60 + (Math.sin(idx) * 20);
      const variance = Math.round((Math.random() - 0.5) * 20);
      const score = Math.max(10, Math.min(100, Math.round(base + variance)));
      const storeCount = Math.max(10, Math.round(score * 1.2 + Math.random() * 30));
      const rating = Math.round((3.8 + (score / 100) * 1.2 + (Math.random() - 0.5) * 0.4) * 10) / 10; // 3.5 - 5.0
      return { term: brand, score, storeCount, rating };
    });
    // Sort descending by score and keep top 8
    byMarketplace[mkt] = list.sort((a, b) => b.score - a.score).slice(0, 8);
  });

  return { marketplaces, byMarketplace, geo };
}