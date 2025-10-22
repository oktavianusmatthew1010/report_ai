import React, { useEffect, useMemo, useState } from 'react';
import LineChart from './LineChart';
import GaugeChart from './GaugeChart';
import { useWeatherContext } from '../context/WeatherContext';
import { fetchCityWeather, geocodeCity } from '../utils/weatherProvider';

const cToF = (c) => Math.round(c * 9 / 5 + 32);

const WeatherSection = () => {
  const { cities, favorites, selectedCity, setSelectedCity, addCity, removeCity, pinFavorite, unpinFavorite, cityMap } = useWeatherContext();
  const [unit, setUnit] = useState('C'); // 'C' | 'F'
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);
  const [newCityName, setNewCityName] = useState('');

  useEffect(() => {
    let alive = true;
    const load = async () => {
      const cityObj = cityMap.get(selectedCity);
      if (!cityObj) return;
      setLoading(true);
      setError(null);
      const res = await fetchCityWeather(cityObj);
      if (!alive) return;
      if (!res) {
        setError('Unable to load weather data');
      }
      setData(res);
      setLoading(false);
    };
    load();
    return () => { alive = false; };
  }, [selectedCity, cityMap]);

  const tempDisplay = useMemo(() => {
    if (!data) return '--';
    const c = data.tempC;
    return unit === 'C' ? `${c}°C` : `${cToF(c)}°F`;
  }, [data, unit]);

  const dailyTrendSeries = useMemo(() => {
    if (!data?.dailyForecast) return [];
    return data.dailyForecast.map((d) => ({
      label: d.day, // e.g., Mon, Tue
      value: unit === 'C' ? d.maxC : cToF(d.maxC),
    }));
  }, [data, unit]);

  const analysisText = useMemo(() => {
    if (!data) return '';
    const heatRisk = data.tempC >= 32 ? 'Elevated heat' : data.tempC >= 29 ? 'Warm' : 'Mild';
    const humidityNote = data.humidity >= 80 ? 'high humidity' : data.humidity >= 70 ? 'moderate humidity' : 'comfortable humidity';
    const rainNote = data.rainChance >= 60 ? 'likely rain' : data.rainChance >= 40 ? 'possible showers' : 'low rain chance';
    const coastalNote = data.region === 'coastal' ? 'Coastal pattern (sea breeze, more humidity).' : 'Inland pattern (larger diurnal range).';
    const seasonNote = `Season: ${data.season} (typical Indonesia: Wet ~ Nov–Apr, Dry ~ May–Oct).`;
    return `${selectedCity}: ${heatRisk}, ${humidityNote}, ${rainNote}. Wind ${data.windKph} kph. Condition: ${data.condition}. ${coastalNote} ${seasonNote}`;
  }, [selectedCity, data]);

  const handleAddCity = async () => {
    if (!newCityName.trim()) return;
    const geo = await geocodeCity(newCityName.trim(), 'ID');
    if (geo) {
      addCity({ name: geo.name, lat: geo.lat, lon: geo.lon, region: 'inland' });
      setSelectedCity(geo.name);
      setNewCityName('');
    } else {
      setError('City not found or provider unavailable');
    }
  };

  return (
    <div className="bg-[#121212] text-white">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Weather Insights (Indonesia)</h2>
          <p className="text-[#b3b3b3] text-sm">Real-time conditions, forecasts, and coastal vs. inland patterns.</p>
        </div>
        <div className="bg-[#1f1f1f] rounded-full p-1 flex space-x-1">
          <button onClick={() => setUnit('C')} className={`px-3 py-1 rounded-full text-xs ${unit === 'C' ? 'bg-[#E91E63] text-white' : 'text-[#b3b3b3]'}`}>°C</button>
          <button onClick={() => setUnit('F')} className={`px-3 py-1 rounded-full text-xs ${unit === 'F' ? 'bg-[#E91E63] text-white' : 'text-[#b3b3b3]'}`}>°F</button>
        </div>
      </div>

      {/* City selector and favorites */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex flex-wrap gap-2">
          {cities.map((c) => (
            <div key={c.name} className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm ${selectedCity === c.name ? 'bg-[#E91E63] text-white' : 'bg-[#282828] text-[#b3b3b3]'}`}>
              <button onClick={() => setSelectedCity(c.name)}>{c.name}</button>
              <button title="Pin favorite" onClick={() => pinFavorite(c.name)} className={`text-xs ${favorites.includes(c.name) ? 'text-yellow-400' : 'text-[#b3b3b3]'}`}>★</button>
              <button title="Remove" onClick={() => removeCity(c.name)} className="text-xs text-[#b3b3b3]">✕</button>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <input value={newCityName} onChange={(e) => setNewCityName(e.target.value)} placeholder="Add city (ID)" className="bg-[#1f1f1f] text-[#b3b3b3] px-3 py-2 rounded-lg text-sm" />
          <button onClick={handleAddCity} className="px-3 py-2 rounded-lg text-sm bg-[#E91E63] text-white">Add</button>
        </div>
      </div>

      {error && (
        <div className="bg-[#2a1f23] text-[#ffb3c1] p-3 rounded-md mb-4 text-sm">{error}</div>
      )}

      {/* Summary cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-[#181818] rounded-lg p-4">
          <div className="text-sm text-[#b3b3b3]">Temperature</div>
          <div className="text-2xl font-semibold mt-1">{tempDisplay}</div>
        </div>
        <div className="bg-[#181818] rounded-lg p-4">
          <div className="text-sm text-[#b3b3b3]">Humidity</div>
          <div className="text-2xl font-semibold mt-1">{data ? `${data.humidity}%` : '--'}</div>
        </div>
        <div className="bg-[#181818] rounded-lg p-4">
          <div className="text-sm text-[#b3b3b3]">Wind</div>
          <div className="text-2xl font-semibold mt-1">{data ? `${data.windKph} kph` : '--'}</div>
        </div>
        <div className="bg-[#181818] rounded-lg p-4">
          <div className="text-sm text-[#b3b3b3]">Condition</div>
          <div className="text-2xl font-semibold mt-1">{data ? data.condition : '--'}</div>
        </div>
      </div>

      {/* Charts and analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        <div className="bg-[#181818] rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-lg font-semibold">Daily Max Temperature (7 days)</h3>
            <span className="text-xs text-[#b3b3b3]">{unit === 'C' ? '°C' : '°F'}</span>
          </div>
          <div className="h-48">
            <LineChart data={dailyTrendSeries} xLabel="Day" yLabel="Temperature" color="#509BF5" />
          </div>
        </div>
        <div className="bg-[#181818] rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-lg font-semibold">Rain Chance</h3>
            <span className="text-xs text-[#b3b3b3]">Probability</span>
          </div>
          <div className="h-48">
            <GaugeChart
              value={data?.rainChance || 0}
              min={0}
              max={100}
              label={`Rain Chance (${selectedCity})`}
              color="#F59E0B"
              trackColor="rgba(255,255,255,0.1)"
              variant="meter"
              needleColor="#1ED760"
              showEndLabels
              minLabel="0%"
              maxLabel="100%"
            />
          </div>
        </div>
        <div className="bg-[#181818] rounded-lg p-4">
          <h3 className="text-lg font-semibold mb-2">Analysis</h3>
          <p className="text-[#b3b3b3] text-sm leading-relaxed">
            {analysisText}
          </p>
          <ul className="mt-3 text-xs text-[#b3b3b3] list-disc pl-5">
            <li>Coastal vs. inland behaviors affect humidity and wind patterns.</li>
            <li>Wet season brings higher probabilities of showers and storms.</li>
            <li>Plan outdoor activities with hourly rain probability.</li>
          </ul>
        </div>
      </div>

      {/* Hourly forecast */}
      <div className="bg-[#181818] rounded-lg p-4 mt-6">
        <h3 className="text-lg font-semibold mb-2">Hourly Forecast (24h)</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {(data?.hourlyForecast || []).map((h, idx) => (
            <div key={idx} className="bg-[#1f1f1f] rounded-md p-3 text-sm">
              <div className="text-[#b3b3b3]">{h.time}</div>
              <div className="font-semibold">{unit === 'C' ? `${h.tempC}°C` : `${cToF(h.tempC)}°F`}</div>
              <div className="text-xs text-[#b3b3b3]">Rain: {h.rainChance}%</div>
            </div>
          ))}
        </div>
      </div>

      {/* Daily forecast cards */}
      <div className="bg-[#181818] rounded-lg p-4 mt-6">
        <h3 className="text-lg font-semibold mb-2">Daily Forecast (7 days)</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
          {(data?.dailyForecast || []).map((d, idx) => (
            <div key={idx} className="bg-[#1f1f1f] rounded-md p-3 text-sm">
              <div className="text-[#b3b3b3]">{d.day}</div>
              <div className="font-semibold">{unit === 'C' ? `${d.minC}–${d.maxC}°C` : `${cToF(d.minC)}–${cToF(d.maxC)}°F`}</div>
              <div className="text-xs text-[#b3b3b3]">Rain: {d.rainChance}%</div>
            </div>
          ))}
        </div>
      </div>

      {loading && <div className="text-center text-[#b3b3b3] text-sm mt-4">Loading...</div>}
    </div>
  );
};

export default WeatherSection;