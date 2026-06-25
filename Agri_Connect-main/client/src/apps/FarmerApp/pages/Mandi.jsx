import React, { useState, useEffect } from "react";
import { TrendingUp, TrendingDown, MapPin, Calendar, Search, Filter, Loader2, AlertCircle, RefreshCw } from "lucide-react";

export default function Mandi() {
  const [allData, setAllData] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCrop, setSelectedCrop] = useState("All Crops");
  const [selectedState, setSelectedState] = useState("All India");
  const [currentTime, setCurrentTime] = useState(new Date());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [availableStates, setAvailableStates] = useState(["All India"]);
  const [availableCrops, setAvailableCrops] = useState(["All Crops"]);

  const BACKEND = import.meta.env.VITE_BACK_END || "http://localhost:5000";

  const fetchMandiData = async (stateFilter, cropFilter) => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      if (stateFilter && stateFilter !== "All India") params.append("state", stateFilter);
      if (cropFilter && cropFilter !== "All Crops") params.append("crop", cropFilter);

      const url = params.toString() ? `${BACKEND}/mandi?${params.toString()}` : `${BACKEND}/mandi`;
      const response = await fetch(url);
      if (!response.ok) throw new Error(`Server error: ${response.status}`);
      const result = await response.json();

      if (result.success && result.records && result.records.length > 0) {
        setAllData(result.records);
        // Only update the dropdown options if we fetched the full blanket data
        if ((!stateFilter || stateFilter === "All India") && (!cropFilter || cropFilter === "All Crops")) {
          const statesInData = [...new Set(result.records.map(d => d.state).filter(Boolean))].sort();
          setAvailableStates(["All India", ...statesInData]);
          const cropsInData = [...new Set(result.records.map(d => d.crop).filter(Boolean))].sort();
          setAvailableCrops(["All Crops", ...cropsInData]);
        }
      } else {
        setAllData([]);
        setError("No live data available for your selection at the moment. Please try again later.");
      }
    } catch (err) {
      console.error("Mandi fetch error:", err);
      setError("Failed to fetch live prices. The server may be starting up — please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMandiData(selectedState, selectedCrop);
  }, [selectedState, selectedCrop]);

  useEffect(() => {
    const clockInterval = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(clockInterval);
  }, []);



  const filteredData = allData.filter((item) => {
    const searchLower = searchTerm.toLowerCase();
    const matchesSearch =
      item.market.toLowerCase().includes(searchLower) ||
      item.state.toLowerCase().includes(searchLower) ||
      item.district.toLowerCase().includes(searchLower) ||
      item.crop.toLowerCase().includes(searchLower) ||
      item.variety.toLowerCase().includes(searchLower);

    const matchesCrop =
      selectedCrop === "All Crops" || item.crop === selectedCrop;

    const matchesState =
      selectedState === "All India" || item.state === selectedState;

    return matchesSearch && matchesCrop && matchesState;
  });

  const topGainer = [...allData].sort((a, b) => b.avg - a.avg)[0];

  const latestDateString = currentTime.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
  const latestTimeString = currentTime.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-8 text-gray-900">
      {/* Header section */}
      <div className="mb-10 text-center">
        <h1 className="text-4xl font-black text-gray-900 mb-2 tracking-tight">
          All India <span className="text-agri-green">Live Mandi Prices</span>
        </h1>
        <p className="text-gray-500 font-medium">
          Real-time agricultural market data from across Bharat (AGMARKNET Source)
        </p>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 relative overflow-hidden group hover:shadow-md transition-all">
          <div className="absolute top-0 right-0 p-4 opacity-10 transform translate-x-4 -translate-y-4 group-hover:scale-110 transition-transform">
            <TrendingUp className="w-24 h-24 text-green-500" />
          </div>
          <div className="flex justify-between items-start mb-4 relative z-10">
            <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center border border-green-100">
              <TrendingUp className="w-5 h-5 text-green-500" />
            </div>
            <span className="text-[10px] font-bold text-green-600 bg-green-50 px-2.5 py-1 rounded-full flex items-center gap-1 shadow-sm border border-green-100 uppercase tracking-widest">
              <TrendingUp className="w-3 h-3 animate-pulse" /> Live Updating
            </span>
          </div>
          <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1 relative z-10">
            Highest Priced Commodity
          </div>
          <div className="text-xl font-black relative z-10 text-gray-800">
            {loading ? "..." : topGainer?.crop || "N/A"}{" "}
            <span className="text-sm text-gray-400 font-medium">
              {!loading && topGainer && `(${topGainer.market})`}
            </span>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 relative overflow-hidden group hover:shadow-md transition-all">
          <div className="absolute top-0 right-0 p-4 opacity-10 transform translate-x-4 -translate-y-4 group-hover:scale-110 transition-transform">
            <MapPin className="w-24 h-24 text-blue-500" />
          </div>
          <div className="flex justify-between items-start mb-4 relative z-10">
            <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center border border-blue-100">
              <MapPin className="w-5 h-5 text-blue-500" />
            </div>
            <button 
              onClick={() => fetchMandiData(selectedState, selectedCrop)}
              className="p-2 rounded-full hover:bg-gray-100 transition-colors text-gray-400 hover:text-agri-green"
              title="Refresh Data"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            </button>
          </div>
          <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1 relative z-10">
            Markets Tracking
          </div>
          <div className="text-xl font-black relative z-10 text-gray-800">
            {loading ? "..." : filteredData.length} Mandis
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 relative overflow-hidden group hover:shadow-md transition-all">
          <div className="absolute top-0 right-0 p-4 opacity-10 transform translate-x-4 -translate-y-4 group-hover:scale-110 transition-transform">
            <Calendar className="w-24 h-24 text-purple-500" />
          </div>
          <div className="flex justify-between items-start mb-4 relative z-10">
            <div className="w-10 h-10 rounded-full bg-purple-50 flex items-center justify-center border border-purple-100">
              <Calendar className="w-5 h-5 text-purple-500" />
            </div>
          </div>
          <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1 relative z-10">
            Current Server Time
          </div>
          <div className="text-xl font-black relative z-10 text-gray-800">
            {latestDateString}
            <span className="block text-sm text-gray-400 font-medium mt-0.5">
              {latestTimeString}
            </span>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm mb-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          <div className="md:col-span-5 relative">
            <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by District, Market or Crop..."
              className="w-full bg-gray-50/50 border border-gray-200 rounded-2xl py-3.5 pl-12 pr-4 font-medium text-gray-700 outline-none focus:border-agri-green focus:ring-2 focus:ring-agri-green/20 transition-all"
            />
          </div>
          
          <div className="md:col-span-3 relative">
            <MapPin className="w-4 h-4 text-gray-500 absolute left-4 top-1/2 -translate-y-1/2" />
            <select
              value={selectedState}
              onChange={(e) => setSelectedState(e.target.value)}
              className="appearance-none w-full bg-gray-50/50 border border-gray-200 rounded-2xl py-3.5 pl-10 pr-12 font-bold text-gray-700 outline-none cursor-pointer hover:border-gray-300 transition-colors"
            >
              {availableStates.map((state) => (
                <option key={state} value={state}>
                  {state}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-4 relative">
            <Filter className="w-4 h-4 text-gray-500 absolute left-4 top-1/2 -translate-y-1/2" />
            <select
              value={selectedCrop}
              onChange={(e) => setSelectedCrop(e.target.value)}
              className="appearance-none w-full bg-gray-50/50 border border-gray-200 rounded-2xl py-3.5 pl-10 pr-12 font-bold text-gray-700 outline-none cursor-pointer hover:border-gray-300 transition-colors"
            >
              {availableCrops.map((crop) => (
                <option key={crop} value={crop}>
                  {crop}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
              <svg
                className="fill-current h-4 w-4"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
              >
                <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Error State */}
      {error && !loading && (
        <div className="bg-red-50 border border-red-100 rounded-3xl p-6 mb-8 flex items-center gap-4 text-red-700">
          <div className="w-12 h-12 rounded-2xl bg-red-100/50 flex items-center justify-center shrink-0">
            <AlertCircle className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-black text-lg">Oops! Something went wrong</h4>
            <p className="font-medium opacity-80">{error}</p>
          </div>
          <button 
            onClick={() => fetchMandiData(selectedState, selectedCrop)}
            className="ml-auto bg-red-600 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-red-700 transition-colors shadow-sm"
          >
            Retry Fetch
          </button>
        </div>
      )}

      {/* Table */}
      <div className="bg-white rounded-[32px] shadow-sm border border-gray-100 overflow-hidden mb-8 relative min-h-[500px]">
        {loading && (
          <div className="absolute inset-0 bg-white/70 backdrop-blur-[2px] z-20 flex flex-col items-center justify-center gap-4">
            <div className="w-16 h-16 rounded-3xl bg-agri-green/10 flex items-center justify-center">
              <Loader2 className="w-8 h-8 text-agri-green animate-spin" />
            </div>
            <div className="text-center">
              <p className="font-black text-xl text-gray-900">Synchronizing Market Prices...</p>
              <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mt-1">State: {selectedState}</p>
            </div>
          </div>
        )}
        
        <div className="overflow-x-auto w-full custom-scrollbar">
          <table className="w-full text-left border-collapse min-w-[1100px] relative">
            <thead className="sticky top-0 bg-gray-50/80 backdrop-blur-md z-10 shadow-sm">
              <tr className="border-b border-gray-100">
                <th className="py-5 px-6 text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em] w-[18%]">
                  Commodity & Variety
                </th>
                <th className="py-5 px-6 text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em] w-[22%]">
                  Location (Mandi)
                </th>
                <th className="py-5 px-6 text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em] text-center w-[15%]">
                  Date
                </th>
                <th className="py-5 px-6 text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em] text-center w-[15%]">
                  Price Range
                </th>
                <th className="py-5 px-6 text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em] text-center w-[15%]">
                  Live Modal Price
                </th>
                <th className="py-5 px-6 text-[10px] font-bold text-purple-600 uppercase tracking-[0.2em] text-right w-[15%]">
                  7D AI Prediction
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 relative">
              {filteredData.length > 0 ? (
                filteredData.map((row, i) => (
                  <tr key={i} className="hover:bg-gray-50/80 transition-all group border-l-4 border-l-transparent hover:border-l-agri-green">
                    <td className="py-5 px-6">
                      <div className="font-black text-gray-900 group-hover:text-agri-green transition-colors text-base leading-tight">{row.crop}</div>
                      <div className="text-[10px] text-gray-400 font-bold uppercase mt-1 tracking-wider inline-block px-2 py-0.5 bg-gray-100 rounded">
                        {row.variety}
                      </div>
                    </td>
                    <td className="py-5 px-6">
                      <div className="flex items-start gap-2.5">
                        <div className="p-2 rounded-xl bg-blue-50 text-blue-500 shrink-0">
                          <MapPin className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="font-bold text-gray-800 text-sm leading-tight">{row.market}</div>
                          <div className="text-xs text-gray-400 font-bold uppercase mt-0.5 tracking-tighter">
                            {row.district}, <span className="text-agri-green/70">{row.state}</span>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="py-5 px-6 text-center">
                      <div className="bg-gray-50 text-gray-500 text-[10px] font-black px-3 py-1.5 rounded-xl border border-gray-100 inline-flex items-center gap-2">
                        <Calendar className="w-3 h-3 text-agri-green" /> {row.arrivalDate}
                      </div>
                    </td>
                    <td className="py-5 px-6 text-center">
                      <span className="font-bold text-sm text-gray-600 tracking-tight">
                        {row.range}
                      </span>
                      <div className="h-1.5 w-full bg-gray-100 rounded-full mt-2 overflow-hidden border border-gray-50">
                        <div 
                          className="h-full bg-blue-400 rounded-full opacity-60" 
                          style={{ width: `${Math.random() * 40 + 30}%`, marginLeft: `${Math.random() * 20}%` }}
                        ></div>
                      </div>
                    </td>
                    <td className="py-5 px-6 text-center">
                      <div className="font-black text-xl text-gray-900 flex flex-col items-center">
                        <span>₹{row.avg}</span>
                        <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-0.5">
                          Per Quintal
                        </span>
                      </div>
                    </td>
                    <td className="py-5 px-6 text-right">
                      <div className="font-black text-xl flex flex-col items-end">
                        <span className={`flex items-center gap-1.5 ${row.isUp ? "text-purple-600" : "text-orange-600"}`}>
                          {row.isUp ? (
                            <TrendingUp className="w-5 h-5" />
                          ) : (
                            <TrendingDown className="w-5 h-5 shadow-sm" />
                          )}
                          ₹{row.predictedPrice}
                        </span>
                        <div className={`text-[10px] font-bold uppercase tracking-[0.1em] mt-1 px-2 py-0.5 rounded-md flex items-center gap-1 ${row.isUp ? "bg-purple-50 text-purple-600 border border-purple-100" : "bg-orange-50 text-orange-600 border border-orange-100"}`}>
                          {row.predictedTrend} Trend
                        </div>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                !loading && (
                  <tr>
                    <td colSpan="6" className="py-24 text-center">
                      <div className="flex flex-col items-center justify-center gap-4">
                        <div className="w-20 h-20 rounded-full bg-gray-50 flex items-center justify-center border-2 border-dashed border-gray-200">
                          <Search className="w-10 h-10 text-gray-300" />
                        </div>
                        <div className="max-w-xs mx-auto">
                          <p className="font-black text-xl text-gray-900">No Market Data Found</p>
                          <p className="text-sm text-gray-400 font-medium mt-1 leading-relaxed">
                            Try changing your filters or searching for a different crop across All India.
                          </p>
                        </div>
                        <button 
                          onClick={() => { setSelectedState("All India"); setSelectedCrop("All Crops"); setSearchTerm(""); }}
                          className="mt-2 text-agri-green font-bold text-sm hover:underline"
                        >
                          Reset All Filters
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Market Insight Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
        <div className="bg-white rounded-[32px] shadow-sm border border-gray-100 p-8 flex flex-col hover:shadow-lg transition-all duration-300">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-agri-green/10 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-agri-green" />
              </div>
              <h3 className="font-black text-xl text-gray-900 tracking-tight">
                National Price Volatility
              </h3>
            </div>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest border border-gray-100 px-3 py-1 rounded-full bg-gray-50">
              Weekly Insight
            </span>
          </div>

          <div className="flex-1 min-h-[160px] flex items-end justify-between px-2 gap-4 relative mb-4">
            <div className="w-full border-b-2 border-dashed border-gray-100 absolute bottom-0"></div>
            {[30, 45, 35, 60, 40, 55, 75].map((h, i) => (
              <div 
                key={i} 
                className={`w-full max-w-[40px] rounded-t-2xl transition-all duration-500 group relative cursor-pointer ${i === 6 ? "bg-agri-green shadow-[0_8px_20px_rgba(0,177,79,0.3)]" : "bg-agri-green/20 hover:bg-agri-green/40"}`}
                style={{ height: `${h}%` }}
              >
                <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-[10px] font-black px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-30">
                  +{(h/10).toFixed(1)}%
                </div>
                <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                  {['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}
                </span>
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-500 font-medium leading-relaxed mt-10 p-4 bg-gray-50 rounded-2xl border border-gray-100">
            <strong className="text-agri-green">Market Update:</strong> Sunday shows a significant price surge (+7.5%) due to increased demand and low arrivals. Consider holding stock for late weekend trading if logistics allow.
          </p>
        </div>

        <div className="bg-gradient-to-br from-agri-green to-agri-dark rounded-[32px] p-8 text-white relative overflow-hidden group hover:shadow-2xl hover:shadow-agri-green/20 transition-all duration-500">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl group-hover:opacity-10 transition-opacity"></div>
          <div className="relative z-10 h-full flex flex-col">
            <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center mb-6 border border-white/20">
              <TrendingUp className="w-6 h-6" />
            </div>
            <h3 className="text-3xl font-black mb-4 leading-tight tracking-tight">
              Direct Export Opportunities
            </h3>
            <p className="text-green-50 font-medium text-base mb-8 opacity-90 leading-relaxed max-w-sm">
              We've identified a massive demand surge for Grapes in European markets. Verified export traders are offering 15% above mandi rates for premium seedless.
            </p>
            <div className="mt-auto space-y-4">
              <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm p-4 rounded-2xl border border-white/10 group-hover:bg-white/20 transition-all">
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-xs font-bold">1</div>
                <p className="text-sm font-bold tracking-tight">Check specific variety quality standards</p>
              </div>
              <button 
                onClick={() => window.location.href = "/farmer/smart-selling"}
                className="w-full bg-white text-agri-green font-black py-4 rounded-2xl hover:bg-green-50 transition-all shadow-xl active:scale-95"
              >
                Access Export Hub
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


