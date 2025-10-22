// OpenWeather provider wrapper and mapping utilities
// Requires env: VITE_OPENWEATHER_API_KEY

const KPH_PER_MS = 3.6;

const monthToSeason = (m) => {
  // Indonesia: Wet season ~ Nov–Apr, Dry ~ May–Oct
  if (m === 10 || m === 11 || m === 0 || m === 1 || m === 2 || m === 3) return 'Wet';
  return 'Dry';
};

export async function geocodeCity(name, country = 'ID') {
  const key = import.meta.env.VITE_OPENWEATHER_API_KEY;
  if (!key) return null;
  try {
    const url = `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(name)},${country}&limit=1&appid=${key}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Geocoding failed');
    const data = await res.json();
    const top = data?.[0];
    if (!top) return null;
    return { name: top.name, lat: top.lat, lon: top.lon };
  } catch (e) {
    console.warn('Geocode error', e);
    return null;
  }
}

export async function fetchCityWeather(city) {
  const key = import.meta.env.VITE_OPENWEATHER_API_KEY;
  const units = 'metric';
  const hasKey = Boolean(key);
  if (!hasKey) {
    // Fallback dummy mapping when key missing
    const tempC = 30;
    const now = new Date();
    const season = monthToSeason(now.getMonth());
    const hourly = Array.from({ length: 8 }).map((_, i) => ({
      time: `${((now.getHours() + i) % 24).toString().padStart(2, '0')}:00`,
      tempC: tempC - 2 + Math.round(Math.sin(i) * 2),
      rainChance: Math.max(0, Math.round(40 + Math.sin(i) * 10)),
    }));
    const daily = Array.from({ length: 7 }).map((_, i) => {
      const d = new Date(now.getTime() + i * 86400000);
      const day = d.toLocaleDateString(undefined, { weekday: 'short' });
      return { day, minC: tempC - 5, maxC: tempC + 1, rainChance: 35 + i };
    });
    return {
      tempC,
      humidity: 75,
      windKph: 14,
      condition: 'Partly Cloudy',
      rainChance: 40,
      hourlyForecast: hourly,
      dailyForecast: daily,
      season,
      region: city.region || 'coastal',
    };
  }

  try {
    const currentUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${city.lat}&lon=${city.lon}&appid=${key}&units=${units}`;
    const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?lat=${city.lat}&lon=${city.lon}&appid=${key}&units=${units}`;
    const [currentRes, forecastRes] = await Promise.all([fetch(currentUrl), fetch(forecastUrl)]);
    if (!currentRes.ok || !forecastRes.ok) throw new Error('OpenWeather request failed');
    const current = await currentRes.json();
    const forecast = await forecastRes.json();

    const tempC = Math.round(current.main.temp);
    const humidity = current.main.humidity;
    const windKph = Math.round((current.wind.speed || 0) * KPH_PER_MS);
    const condition = current.weather?.[0]?.description || 'Unknown';

    // Hourly: take next 8 3-hour slots (~24h)
    const hourlyForecast = (forecast.list || []).slice(0, 8).map((item) => {
      const dt = new Date(item.dt * 1000);
      const time = dt.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });
      return {
        time,
        tempC: Math.round(item.main.temp),
        rainChance: Math.round((item.pop || 0) * 100),
      };
    });

    // Daily: group by date, compute min/max and avg pop
    const byDate = new Map();
    (forecast.list || []).forEach((item) => {
      const d = new Date(item.dt * 1000);
      const keyDate = d.toISOString().slice(0, 10);
      const arr = byDate.get(keyDate) || [];
      arr.push(item);
      byDate.set(keyDate, arr);
    });
    const dailyForecast = Array.from(byDate.entries()).slice(0, 7).map(([dateStr, arr]) => {
      const min = Math.min(...arr.map((i) => i.main.temp_min));
      const max = Math.max(...arr.map((i) => i.main.temp_max));
      const avgPop = arr.reduce((sum, i) => sum + (i.pop || 0), 0) / arr.length;
      const d = new Date(dateStr);
      const day = d.toLocaleDateString(undefined, { weekday: 'short' });
      return { day, minC: Math.round(min), maxC: Math.round(max), rainChance: Math.round(avgPop * 100) };
    });

    const now = new Date();
    const season = monthToSeason(now.getMonth());

    // Rain chance: use first forecast item's pop if available
    const rainChance = hourlyForecast[0]?.rainChance ?? 0;

    return {
      tempC,
      humidity,
      windKph,
      condition,
      rainChance,
      hourlyForecast,
      dailyForecast,
      season,
      region: city.region || 'coastal',
    };
  } catch (e) {
    console.warn('Weather fetch error', e);
    return null;
  }
}