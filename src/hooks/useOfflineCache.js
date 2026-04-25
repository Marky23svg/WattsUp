// ==================== FEATURE 10: OFFLINE CACHE HOOK ====================
// This hook manages saving and loading station data for offline use

import { useState, useEffect } from 'react';

// Cache keys for localStorage
const CACHE_KEYS = {
  STATIONS: 'wattsup_cached_stations',
  LAST_LOCATION: 'wattsup_last_location',
  LAST_SEARCH: 'wattsup_last_search',
  CACHE_TIME: 'wattsup_cache_time'
};

// Cache expiration time (24 hours)
const CACHE_EXPIRY = 24 * 60 * 60 * 1000;

export function useOfflineCache() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [cachedData, setCachedData] = useState(null);

  // Monitor online/offline status
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Save stations to cache
  const saveToCache = (stations, location) => {
    try {
      const cacheData = {
        stations: stations,
        location: location,
        timestamp: Date.now()
      };
      localStorage.setItem(CACHE_KEYS.STATIONS, JSON.stringify(cacheData));
      if (location) {
        localStorage.setItem(CACHE_KEYS.LAST_LOCATION, JSON.stringify(location));
      }
      setCachedData(cacheData);
    } catch (error) {
      console.error('Failed to save to cache:', error);
    }
  };

  // Load stations from cache
  const loadFromCache = () => {
    try {
      const cached = localStorage.getItem(CACHE_KEYS.STATIONS);
      if (cached) {
        const data = JSON.parse(cached);
        // Check if cache is still valid (not expired)
        if (Date.now() - data.timestamp < CACHE_EXPIRY) {
          setCachedData(data);
          return data;
        }
      }
      return null;
    } catch (error) {
      console.error('Failed to load from cache:', error);
      return null;
    }
  };

  // Get last location from cache
  const getLastLocation = () => {
    try {
      const lastLocation = localStorage.getItem(CACHE_KEYS.LAST_LOCATION);
      return lastLocation ? JSON.parse(lastLocation) : null;
    } catch (error) {
      return null;
    }
  };

  // Clear all cache
  const clearCache = () => {
    localStorage.removeItem(CACHE_KEYS.STATIONS);
    localStorage.removeItem(CACHE_KEYS.LAST_LOCATION);
    localStorage.removeItem(CACHE_KEYS.LAST_SEARCH);
    localStorage.removeItem(CACHE_KEYS.CACHE_TIME);
    setCachedData(null);
  };

  return {
    isOnline,
    cachedData,
    saveToCache,
    loadFromCache,
    getLastLocation,
    clearCache,
    isCacheValid: cachedData ? (Date.now() - cachedData.timestamp < CACHE_EXPIRY) : false
  };
}