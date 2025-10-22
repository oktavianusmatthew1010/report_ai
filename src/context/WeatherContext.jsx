import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

const WeatherContext = createContext(null);

const DEFAULT_CITIES = [
  { name: 'Jakarta', lat: -6.2088, lon: 106.8456, region: 'coastal' },
  { name: 'Surabaya', lat: -7.2575, lon: 112.7520, region: 'coastal' },
  { name: 'Bandung', lat: -6.9175, lon: 107.6191, region: 'inland' },
  { name: 'Medan', lat: 3.5952, lon: 98.6722, region: 'inland' },
  { name: 'Denpasar', lat: -8.65, lon: 115.216, region: 'coastal' },
  { name: 'Yogyakarta', lat: -7.797, lon: 110.37, region: 'inland' },
  { name: 'Makassar', lat: -5.1477, lon: 119.4327, region: 'coastal' },
  { name: 'Balikpapan', lat: -1.265, lon: 116.831, region: 'coastal' },
];

const STORAGE_KEYS = {
  cities: 'weather:cities',
  favorites: 'weather:favorites',
  selected: 'weather:selectedCity',
};

export const WeatherProvider = ({ children }) => {
  const [cities, setCities] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.cities);
      return raw ? JSON.parse(raw) : DEFAULT_CITIES;
    } catch {
      return DEFAULT_CITIES;
    }
  });
  const [favorites, setFavorites] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.favorites);
      return raw ? JSON.parse(raw) : ['Jakarta', 'Surabaya'];
    } catch {
      return ['Jakarta', 'Surabaya'];
    }
  });
  const [selectedCity, setSelectedCity] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.selected);
      return raw || 'Jakarta';
    } catch {
      return 'Jakarta';
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.cities, JSON.stringify(cities));
  }, [cities]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.selected, selectedCity);
  }, [selectedCity]);

  const cityMap = useMemo(() => {
    const map = new Map();
    cities.forEach((c) => map.set(c.name, c));
    return map;
  }, [cities]);

  const addCity = (cityObj) => {
    setCities((prev) => {
      if (prev.find((c) => c.name.toLowerCase() === cityObj.name.toLowerCase())) return prev;
      return [...prev, cityObj];
    });
  };

  const removeCity = (name) => {
    setCities((prev) => prev.filter((c) => c.name !== name));
    setFavorites((prev) => prev.filter((f) => f !== name));
    setSelectedCity((curr) => (curr === name ? (cities[0]?.name || 'Jakarta') : curr));
  };

  const pinFavorite = (name) => {
    setFavorites((prev) => (prev.includes(name) ? prev : [...prev, name]));
  };

  const unpinFavorite = (name) => {
    setFavorites((prev) => prev.filter((f) => f !== name));
  };

  const value = {
    cities,
    cityMap,
    favorites,
    selectedCity,
    setSelectedCity,
    addCity,
    removeCity,
    pinFavorite,
    unpinFavorite,
  };

  return <WeatherContext.Provider value={value}>{children}</WeatherContext.Provider>;
};

export const useWeatherContext = () => {
  const ctx = useContext(WeatherContext);
  if (!ctx) throw new Error('useWeatherContext must be used within WeatherProvider');
  return ctx;
};