import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, CloudRain, Sun, Cloud, Wind, Droplets, MapPin, Search, ThermometerSun, AlertTriangle, TrendingUp, Calendar, BarChart2 } from "lucide-react";
import { ComposedChart, Area, Line, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

// Initial mock data simulating a live weather feed across India
const initialWeatherData = [
  { state: "Delhi", city: "New Delhi", temp: 35, humidity: 45, wind: 12, condition: "Sunny", rainfall: 0 },
  { state: "Maharashtra", city: "Mumbai", temp: 31, humidity: 75, wind: 18, condition: "Partly Cloudy", rainfall: 2 },
  { state: "Maharashtra", city: "Pune", temp: 28, humidity: 60, wind: 15, condition: "Clear", rainfall: 0 },
  { state: "Telangana", city: "Hyderabad", temp: 36, humidity: 40, wind: 10, condition: "Sunny", rainfall: 0 },
  { state: "Telangana", city: "Warangal", temp: 37, humidity: 38, wind: 8, condition: "Sunny", rainfall: 0 },
  { state: "Andhra Pradesh", city: "Visakhapatnam", temp: 32, humidity: 80, wind: 22, condition: "Cloudy", rainfall: 5 },
  { state: "Andhra Pradesh", city: "Vijayawada", temp: 38, humidity: 65, wind: 14, condition: "Sunny", rainfall: 0 },
  { state: "Punjab", city: "Ludhiana", temp: 34, humidity: 55, wind: 16, condition: "Clear", rainfall: 0 },
  { state: "West Bengal", city: "Kolkata", temp: 33, humidity: 85, wind: 10, condition: "Thunderstorms", rainfall: 45 },
  { state: "Karnataka", city: "Bengaluru", temp: 26, humidity: 65, wind: 20, condition: "Partly Cloudy", rainfall: 1 },
  { state: "Tamil Nadu", city: "Chennai", temp: 34, humidity: 78, wind: 15, condition: "Heavy Rain", rainfall: 60 },
  { state: "Gujarat", city: "Ahmedabad", temp: 39, humidity: 35, wind: 12, condition: "Sunny", rainfall: 0 },
  { state: "Kerala", city: "Kochi", temp: 30, humidity: 88, wind: 14, condition: "Raining", rainfall: 25 },
  { state: "Rajasthan", city: "Jaipur", temp: 42, humidity: 20, wind: 25, condition: "Sunny", rainfall: 0 },
  { state: "Madhya Pradesh", city: "Bhopal", temp: 35, humidity: 45, wind: 10, condition: "Clear", rainfall: 0 },
];

const ConditionIcon = ({ condition, className }) => {
  if (condition.includes("Sunny") || condition.includes("Clear")) return <Sun className={`text-orange-500 ${className}`} />;
  if (condition.includes("Rain") || condition.includes("Thunderstorms")) return <CloudRain className={`text-blue-500 ${className}`} />;
  if (condition.includes("Cloudy")) return <Cloud className={`text-gray-400 ${className}`} />;
};

const generate15DayForecastForRegion = (baseTemp, baseRain, baseHum, baseWind) => {
  return Array.from({ length: 15 }).map((_, i) => {
    const date = new Date();
    date.setDate(date.getDate() + i + 1);
    return {
      date: date.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      temp: Math.round(baseTemp + Math.sin(i) * 4),
      rainfall: Math.max(0, Math.round(baseRain + Math.cos(i) * 15)),
      humidity: Math.round(baseHum + Math.sin(i * 1.5) * 20),
      wind: Math.round(baseWind + Math.cos(i * 2) * 6),
    };
  });
};

export default function WeatherReports() {
  const [data, setData] = useState(initialWeatherData);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentTime, setCurrentTime] = useState(new Date());
  const [selectedForecast, setSelectedForecast] = useState(null);
  
  const [selected15DayRegion, setSelected15DayRegion] = useState(initialWeatherData[0].city);

  const currentRegionData = data.find(item => item.city === selected15DayRegion) || data[0];
  const region15DayForecast = generate15DayForecastForRegion(
    currentRegionData.temp,
    currentRegionData.rainfall,
    currentRegionData.humidity,
    currentRegionData.wind
  );

  const generateForecast = (baseData) => {
    if (!baseData) return [];
    const months = ["Apr '26", "May '26", "Jun '26", "Jul '26", "Aug '26", "Sep '26"];
    return months.map((month, index) => {
      const tempVar = Math.sin(index) * 6; // simulate summer/monsoon curve
      const isMonsoon = month.includes("Jul") || month.includes("Aug");
      const rainVar = isMonsoon ? 100 + Math.random() * 150 : Math.random() * 30;
      return {
        month,
        temp: Math.round(baseData.temp + tempVar),
        rainfall: Math.round(baseData.rainfall + rainVar)
      };
    });
  };

  // Simulate Live Weather Data Fluctuation
  useEffect(() => {
    const interval = setInterval(() => {
      setData((prev) =>
        prev.map((item) => {
          // 40% chance to update stats slightly
          if (Math.random() > 0.6) {
            const tempChange = Math.random() > 0.5 ? 0.5 : -0.5;
            const humidityChange = Math.round(Math.random() * 2 - 1);
            return {
              ...item,
              temp: parseFloat((item.temp + tempChange).toFixed(1)),
              humidity: Math.max(10, Math.min(100, item.humidity + humidityChange)),
            };
          }
          return item;
        })
      );
      setCurrentTime(new Date());
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const filteredData = data.filter((item) => {
    const query = searchTerm.toLowerCase();
    return (
      item.city.toLowerCase().includes(query) ||
      item.state.toLowerCase().includes(query) ||
      item.condition.toLowerCase().includes(query)
    );
  });

  const getSevereWeather = () => {
    return data.filter(d => d.rainfall > 30 || d.temp > 40);
  };

  const severeAlerts = getSevereWeather();

  const formattedTime = currentTime.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-8 text-gray-900 font-sans min-h-[calc(100vh-100px)] flex flex-col">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div className="flex items-center gap-4">
          <Link
            to="/farmer/dashboard"
            className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500"
          >
            <ArrowLeft className="w-6 h-6" />
          </Link>
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white shadow-xl shadow-blue-500/20">
            <CloudRain className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight flex items-center gap-2">
              National Weather Center
              <span className="bg-blue-100 text-blue-700 text-[10px] uppercase font-black px-2 py-0.5 rounded-full tracking-widest flex items-center gap-1 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
                Live Map
              </span>
            </h1>
            <p className="text-gray-500 font-medium text-sm mt-1">
              Real-time meteorological tracking across India. No API keys required.
            </p>
          </div>
        </div>

        <div className="bg-white px-5 py-3 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-end">
          <span className="text-xs font-bold text-gray-400 uppercase tracking-widest shadow-sm">Last Synced</span>
          <span className="text-lg font-black text-blue-600 font-mono tracking-tight">{formattedTime}</span>
        </div>
      </div>

      {/* Alerts */}
      {severeAlerts.length > 0 && (
        <div className="mb-8 p-5 bg-gradient-to-r from-red-50 to-orange-50 rounded-2xl border border-red-100 shadow-sm flex flex-col md:flex-row items-center gap-4">
          <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center shrink-0">
            <AlertTriangle className="w-6 h-6 text-red-600 animate-pulse" />
          </div>
          <div className="flex-1">
            <h3 className="text-red-800 font-black text-lg">Active Weather Alerts</h3>
            <p className="text-red-600/80 font-medium text-sm">
              Severe conditions detected in: {severeAlerts.map(a => a.city).join(", ")}. Proceed with caution for agricultural activities.
            </p>
          </div>
        </div>
      )}

      {/* Search Bar */}
      <div className="mb-8 relative max-w-xl">
        <Search className="w-5 h-5 text-gray-400 absolute left-5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search by City, State, or Condition (e.g. Rain)..."
          className="w-full bg-white border border-gray-200 rounded-2xl py-4 pl-14 pr-6 font-medium text-gray-700 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all shadow-sm text-lg"
        />
      </div>

      {/* Weather Trends Graph */}
      {filteredData.length > 0 && (
        <div className="mb-8 bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
          <h2 className="text-xl font-black text-gray-900 mb-6 flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-blue-500" />
            Regional Comparison
          </h2>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart
                data={filteredData}
                margin={{ top: 20, right: 20, bottom: 20, left: -20 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis 
                  dataKey="city" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#6B7280', fontSize: 12, fontWeight: 600 }}
                  dy={10}
                />
                <YAxis 
                  yAxisId="left" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#6B7280', fontSize: 12, fontWeight: 600 }}
                  dx={-10}
                />
                <YAxis 
                  yAxisId="right" 
                  orientation="right" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#6B7280', fontSize: 12, fontWeight: 600 }}
                  dx={10}
                />
                <Tooltip 
                  contentStyle={{ 
                    borderRadius: '16px', 
                    border: 'none', 
                    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                    fontWeight: 'bold'
                  }}
                  cursor={{ fill: '#F3F4F6' }}
                />
                <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px' }} />
                <Bar 
                  yAxisId="right" 
                  dataKey="rainfall" 
                  name="Rainfall (mm)" 
                  fill="#3B82F6" 
                  radius={[4, 4, 0, 0]} 
                  barSize={20}
                />
                <Line 
                  yAxisId="left" 
                  type="monotone" 
                  dataKey="temp" 
                  name="Temperature (°C)" 
                  stroke="#F97316" 
                  strokeWidth={4} 
                  dot={{ r: 4, strokeWidth: 2 }} 
                  activeDot={{ r: 6, strokeWidth: 0 }}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* 15-Day Forecast Graph */}
      {filteredData.length > 0 && (
        <div className="mb-8 bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
            <h2 className="text-xl font-black text-gray-900 flex items-center gap-2">
              <BarChart2 className="w-6 h-6 text-purple-500" />
              15-Day Outlook
            </h2>
            <select
              value={selected15DayRegion}
              onChange={(e) => setSelected15DayRegion(e.target.value)}
              className="px-4 py-2 bg-purple-50 border border-purple-100 rounded-xl text-purple-800 font-bold focus:outline-none focus:ring-2 focus:ring-purple-500/20"
            >
              {data.map((item, idx) => (
                <option key={idx} value={item.city}>{item.city}, {item.state}</option>
              ))}
            </select>
          </div>
          <div className="h-96 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart
                data={region15DayForecast}
                margin={{ top: 20, right: 20, bottom: 20, left: -20 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis 
                  dataKey="date" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#6B7280', fontSize: 12, fontWeight: 600 }}
                  dy={10}
                />
                <YAxis 
                  yAxisId="left" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#6B7280', fontSize: 12, fontWeight: 600 }}
                  dx={-10}
                />
                <YAxis 
                  yAxisId="right" 
                  orientation="right" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#6B7280', fontSize: 12, fontWeight: 600 }}
                  dx={10}
                />
                <Tooltip 
                  contentStyle={{ 
                    borderRadius: '16px', 
                    border: 'none', 
                    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                    fontWeight: 'bold'
                  }}
                  cursor={{ fill: '#F3F4F6' }}
                />
                <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px' }} />
                
                {/* Rainfall uses right axis (mm), can be 0-50+ */}
                <Bar 
                  yAxisId="right" 
                  dataKey="rainfall" 
                  name="Rainfall (mm)" 
                  fill="#3B82F6" 
                  radius={[4, 4, 0, 0]} 
                  barSize={15}
                  opacity={0.7}
                />
                
                {/* Humidity uses right axis (%) */}
                <Line 
                  yAxisId="right" 
                  type="monotone" 
                  dataKey="humidity" 
                  name="Humidity (%)" 
                  stroke="#10B981" 
                  strokeWidth={3} 
                  dot={{ r: 3, strokeWidth: 2 }} 
                  activeDot={{ r: 6, strokeWidth: 0 }}
                />

                {/* Wind uses left axis (km/h) */}
                <Line 
                  yAxisId="left" 
                  type="monotone" 
                  dataKey="wind" 
                  name="Wind (km/h)" 
                  stroke="#8B5CF6" 
                  strokeWidth={3} 
                  dot={{ r: 3, strokeWidth: 2 }} 
                  activeDot={{ r: 6, strokeWidth: 0 }}
                />

                {/* Temp uses left axis (°C) */}
                <Line 
                  yAxisId="left" 
                  type="monotone" 
                  dataKey="temp" 
                  name="Temperature (°C)" 
                  stroke="#F97316" 
                  strokeWidth={4} 
                  dot={{ r: 4, strokeWidth: 2 }} 
                  activeDot={{ r: 6, strokeWidth: 0 }}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredData.length > 0 ? (
          filteredData.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 relative overflow-hidden group hover:shadow-xl hover:border-blue-200 transition-all duration-300 transform hover:-translate-y-1"
            >
              {/* Background Icon Watermark */}
              <div className="absolute -right-6 -top-6 opacity-[0.03] group-hover:scale-110 group-hover:opacity-[0.06] transition-all duration-500 pointer-events-none">
                <ConditionIcon condition={item.condition} className="w-48 h-48" />
              </div>

              {/* Top Row: Location & Main Icon */}
              <div className="flex justify-between items-start mb-6 relative z-10">
                <div>
                  <h3 className="font-black text-xl text-gray-900 tracking-tight">{item.city}</h3>
                  <div className="flex items-center gap-1 text-xs font-bold text-gray-400 uppercase tracking-wider mt-1">
                    <MapPin className="w-3 h-3 text-blue-400" /> {item.state}
                  </div>
                </div>
                <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center border border-gray-100 shadow-sm group-hover:bg-blue-50 transition-colors">
                  <ConditionIcon condition={item.condition} className="w-6 h-6" />
                </div>
              </div>

              {/* Main Temp */}
              <div className="flex items-baseline gap-2 mb-6 relative z-10">
                <span className="text-5xl font-black tracking-tighter text-gray-900 group-hover:text-blue-600 transition-colors">
                  {item.temp}°
                </span>
                <span className="text-sm font-bold text-gray-500 bg-gray-100 px-3 py-1 rounded-full">{item.condition}</span>
              </div>

              {/* Stats Row */}
              <div className="grid grid-cols-3 gap-2 border-t border-gray-50 pt-4 relative z-10">
                <div className="flex flex-col gap-1 items-center">
                  <ThermometerSun className="w-4 h-4 text-orange-400" />
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Feels</span>
                  <span className="text-sm font-bold text-gray-800">{Math.round(item.temp + 2)}°</span>
                </div>
                <div className="flex flex-col gap-1 items-center border-x border-gray-50">
                  <Wind className="w-4 h-4 text-teal-400" />
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Wind</span>
                  <span className="text-sm font-bold text-gray-800">{item.wind} <small className="text-[10px] text-gray-400 font-normal">km/h</small></span>
                </div>
                <div className="flex flex-col gap-1 items-center">
                  <Droplets className="w-4 h-4 text-blue-400" />
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Hum</span>
                  <span className="text-sm font-bold text-gray-800">{item.humidity}%</span>
                </div>
              </div>

              {/* Rainfall Alert for specific items */}
              {item.rainfall > 0 && (
                <div className="mt-4 bg-blue-50 border border-blue-100 rounded-xl p-2 text-center relative z-10">
                  <p className="text-xs font-bold text-blue-700 flex items-center justify-center gap-1">
                    <CloudRain className="w-3 h-3" /> {item.rainfall} mm rainfall detected
                  </p>
                </div>
              )}

              <button 
                onClick={() => setSelectedForecast(item)}
                className="w-full mt-5 bg-gray-50 border border-gray-200 text-gray-600 font-bold text-sm py-3 rounded-xl hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 transition-colors flex items-center justify-center gap-2 relative z-10"
              >
                <Calendar className="w-4 h-4" /> 6-Month AI Forecast
              </button>
            </div>
          ))
        ) : (
          <div className="col-span-full py-20 text-center flex flex-col items-center">
            <Cloud className="w-16 h-16 text-gray-300 mb-4" />
            <h3 className="text-xl font-bold text-gray-600">No matching locations found</h3>
            <p className="text-gray-400 font-medium">Try searching for a different city or state.</p>
          </div>
        )}
      </div>

      {/* Forecast Modal */}
      {selectedForecast && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white max-w-2xl w-full rounded-3xl shadow-2xl p-6 lg:p-8 animate-slide-up relative overflow-hidden">
            <button 
              onClick={() => setSelectedForecast(null)}
              className="absolute top-6 right-6 text-gray-400 hover:text-gray-900 bg-gray-100 hover:bg-gray-200 w-8 h-8 rounded-full flex items-center justify-center transition z-10"
            >
              ✕
            </button>
            
            <h2 className="text-2xl font-black text-gray-900 mb-2 flex items-center gap-2 relative z-10">
              <Calendar className="w-6 h-6 text-blue-500" /> 
              6-Month AI Forecast
            </h2>
            <p className="text-gray-500 font-medium mb-6 relative z-10">
              Predictive meteorological model for <strong className="text-gray-900">{selectedForecast.city}, {selectedForecast.state}</strong>.
            </p>

            <div className="h-72 w-full bg-white rounded-2xl border border-gray-100 mb-2 relative z-10">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart
                  data={generateForecast(selectedForecast)}
                  margin={{ top: 20, right: 20, bottom: 5, left: -20 }}
                >
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12, fontWeight: 600 }} dy={10} />
                  <YAxis yAxisId="left" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12, fontWeight: 600 }} dx={-10} />
                  <YAxis yAxisId="right" orientation="right" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12, fontWeight: 600 }} dx={10} />
                  <Tooltip contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)', fontWeight: 'bold' }} cursor={{ fill: '#F3F4F6' }} />
                  <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px' }} />
                  <Bar yAxisId="right" dataKey="rainfall" name="Rainfall (mm)" fill="#3B82F6" radius={[4, 4, 0, 0]} barSize={25} />
                  <Line yAxisId="left" type="monotone" dataKey="temp" name="Est. Temp (°C)" stroke="#F97316" strokeWidth={4} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6, strokeWidth: 0 }} />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
            
            <div className="mt-6 flex justify-end relative z-10">
              <button 
                onClick={() => setSelectedForecast(null)}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-xl transition shadow-lg w-full sm:w-auto"
              >
                Close Model
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
