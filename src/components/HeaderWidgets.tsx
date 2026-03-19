import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Clock as ClockIcon, Sun, Cloud, CloudRain, CloudLightning, Wind, ChevronDown, RefreshCw } from 'lucide-react';

const TIMEZONES = [
  { label: 'EST', value: 'America/New_York' },
  { label: 'CST', value: 'America/Chicago' },
  { label: 'MST', value: 'America/Denver' },
  { label: 'PST', value: 'America/Los_Angeles' },
];

export const ClockWidget = () => {
  const [time, setTime] = useState(new Date());
  const [timezone, setTimezone] = useState(TIMEZONES[0]);
  const [showSelector, setShowSelector] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative flex items-center gap-3 px-4 py-2 bg-white/5 rounded-xl border border-white/10 group">
      <ClockIcon size={14} className="text-brand-green animate-pulse" />
      <div className="flex flex-col">
        <button 
          onClick={() => setShowSelector(!showSelector)}
          className="flex items-center gap-1 text-[10px] uppercase font-bold text-white/40 tracking-widest leading-none mb-1 hover:text-white transition-colors"
        >
          {timezone.label} Time
          <ChevronDown size={10} className={`transition-transform ${showSelector ? 'rotate-180' : ''}`} />
        </button>
        <span className="text-sm font-mono font-bold text-white tracking-tighter tabular-nums">
          {time.toLocaleTimeString([], { 
            hour: '2-digit', 
            minute: '2-digit', 
            second: '2-digit', 
            hour12: true,
            timeZone: timezone.value 
          })}
        </span>
      </div>

      <AnimatePresence>
        {showSelector && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute top-full left-0 mt-2 w-32 bg-brand-dark/95 backdrop-blur-xl border border-white/10 rounded-lg shadow-2xl z-[60] overflow-hidden"
          >
            {TIMEZONES.map((tz) => (
              <button
                key={tz.value}
                onClick={() => {
                  setTimezone(tz);
                  setShowSelector(false);
                }}
                className={`w-full px-4 py-2 text-left text-[10px] uppercase font-bold tracking-widest transition-colors ${
                  timezone.value === tz.value ? 'bg-brand-green text-black' : 'text-white/60 hover:bg-white/5 hover:text-white'
                }`}
              >
                {tz.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const WeatherWidget = () => {
  const [weather, setWeather] = useState<{ tempC: number; tempF: number; condition: string; location: string } | null>(null);
  const [unit, setUnit] = useState<'C' | 'F'>('F');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const isMounted = React.useRef(true);

  const fetchWeather = async () => {
    if (!isMounted.current) return;
    setLoading(true);
    setError(false);
    
    try {
      // 1. Get location (3s timeout)
      const pos = await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, { 
          timeout: 3000,
          enableHighAccuracy: false
        });
      }).catch(() => null);

      if (!isMounted.current) return;
      
      let weatherData = null;

      // Strategy A: Try wttr.in (good for IP-based location if geolocation fails)
      try {
        const query = pos ? `${pos.coords.latitude},${pos.coords.longitude}` : '';
        const response = await fetch(`https://wttr.in/${query}?format=j1`);
        if (response.ok) {
          const data = await response.json();
          if (data.current_condition?.[0]) {
            const current = data.current_condition[0];
            const area = data.nearest_area?.[0] || { areaName: [{ value: 'Unknown' }] };
            weatherData = {
              tempC: parseInt(current.temp_C),
              tempF: parseInt(current.temp_F),
              condition: current.weatherDesc[0].value,
              location: area.areaName[0].value
            };
          }
        }
      } catch (e) {
        console.warn('wttr.in fetch failed, trying fallback...');
      }

      // Strategy B: Fallback to Open-Meteo if Strategy A failed and we have coordinates
      if (!weatherData && pos) {
        try {
          const { latitude, longitude } = pos.coords;
          const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`);
          if (response.ok) {
            const data = await response.json();
            const current = data.current_weather;
            weatherData = {
              tempC: Math.round(current.temperature),
              tempF: Math.round((current.temperature * 9/5) + 32),
              condition: 'Clear', // Open-Meteo uses codes, simplifying for now
              location: 'Local Area'
            };
          }
        } catch (e) {
          console.warn('Open-Meteo fetch failed');
        }
      }

      // Strategy C: Default to New York if everything else fails
      if (!weatherData) {
        try {
          const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=40.7128&longitude=-74.0060&current_weather=true`);
          if (response.ok) {
            const data = await response.json();
            const current = data.current_weather;
            weatherData = {
              tempC: Math.round(current.temperature),
              tempF: Math.round((current.temperature * 9/5) + 32),
              condition: 'Clear',
              location: 'New York'
            };
          }
        } catch (e) {
          console.warn('Strategy C failed');
        }
      }

      if (!isMounted.current) return;

      if (weatherData) {
        setWeather(weatherData);
      } else {
        throw new Error('All weather sources failed');
      }
    } catch (error) {
      console.error('Weather fetch failed:', error);
      if (isMounted.current) setError(true);
    } finally {
      if (isMounted.current) setLoading(false);
    }
  };

  useEffect(() => {
    isMounted.current = true;
    fetchWeather();
    const interval = setInterval(fetchWeather, 600000);
    
    return () => {
      isMounted.current = false;
      clearInterval(interval);
    };
  }, []);

  const getWeatherIcon = (condition: string) => {
    const c = condition.toLowerCase();
    if (c.includes('sun') || c.includes('clear')) return <Sun className="text-yellow-400" size={18} />;
    if (c.includes('rain')) return <CloudRain className="text-blue-400" size={18} />;
    if (c.includes('thunder') || c.includes('lightning')) return <CloudLightning className="text-purple-400" size={18} />;
    if (c.includes('wind')) return <Wind className="text-slate-400" size={18} />;
    return <Cloud className="text-slate-300" size={18} />;
  };

  if (loading) return (
    <div className="flex items-center gap-3 px-4 py-2 bg-white/5 rounded-xl border border-white/10 animate-pulse">
      <div className="w-4 h-4 bg-white/10 rounded-full" />
      <div className="w-16 h-4 bg-white/10 rounded" />
    </div>
  );

  if (error || !weather) return (
    <button 
      onClick={fetchWeather}
      className="flex items-center gap-3 px-4 py-2 bg-white/5 rounded-xl border border-red-500/30 hover:bg-red-500/10 transition-colors group"
    >
      <RefreshCw size={14} className="text-red-400 group-hover:rotate-180 transition-transform duration-500" />
      <span className="text-[10px] uppercase font-bold text-red-400 tracking-widest">Retry Weather</span>
    </button>
  );

  return (
    <motion.div 
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center gap-3 px-4 py-2 bg-white/5 rounded-xl border border-white/10"
    >
      <motion.div
        animate={{ 
          scale: [1, 1.1, 1],
          rotate: [0, 5, -5, 0]
        }}
        transition={{ 
          duration: 4, 
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        {getWeatherIcon(weather.condition)}
      </motion.div>
      <div className="flex flex-col">
        <span className="text-[10px] uppercase font-bold text-white/40 tracking-widest leading-none mb-1">
          {weather.location}
        </span>
        <div className="flex items-center gap-2">
          <span className="text-sm font-bold text-white tracking-tighter">
            {unit === 'C' ? weather.tempC : weather.tempF}°
          </span>
          <button 
            onClick={() => setUnit(unit === 'C' ? 'F' : 'C')}
            className="text-[10px] font-black text-brand-green hover:text-white transition-colors uppercase"
          >
            {unit}
          </button>
          <span className="text-[10px] font-medium text-white/60 uppercase truncate max-w-[60px]">
            {weather.condition}
          </span>
        </div>
      </div>
    </motion.div>
  );
};
