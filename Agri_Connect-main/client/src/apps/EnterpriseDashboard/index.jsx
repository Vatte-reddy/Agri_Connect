import React, { useState, useEffect } from "react";
import ProfileDropdown from "../../components/ProfileDropdown";
import LanguageSwitcher from "../../components/LanguageSwitcher";
import { Link } from "react-router-dom";
import { MapPin, TrendingUp, RefreshCw, Snowflake, X, Loader2, AlertCircle, Package, Clock } from "lucide-react";

const EnterpriseDashboard = () => {
  const [bids, setBids] = useState({ wheat: 24.5, mangoes: 110.0 });
  const [activeTab, setActiveTab] = useState("LIVE");

  const [reqCrop, setReqCrop] = useState("");
  const [reqQty, setReqQty] = useState("");
  const [isPosting, setIsPosting] = useState(false);
  const [activeReqs, setActiveReqs] = useState([]);

  const [selectedState, setSelectedState] = useState("All India");
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [livePrices, setLivePrices] = useState([]);
  const [pricesLoading, setPricesLoading] = useState(true);
  const [pricesError, setPricesError] = useState(null);

  const [showAddColdStorageModal, setShowAddColdStorageModal] = useState(false);
  const [newColdStorage, setNewColdStorage] = useState({
    name: "",
    state: "Telangana",
    city: "",
    address: "",
    contact: "",
    capacity: "",
  });

  const fetchActiveReqs = async () => {
    try {
      const res = await fetch(`${import.meta.env.VITE_BACK_END}/requirements`);
      if (res.ok) {
        const data = await res.json();
        setActiveReqs(data);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const fetchPricesByState = async (state) => {
    setPricesLoading(true);
    setPricesError(null);
    try {
      const params = new URLSearchParams();
      if (state && state !== "All India") params.append("state", state);

      const url = params.toString() ? `${import.meta.env.VITE_BACK_END}/mandi?${params.toString()}` : `${import.meta.env.VITE_BACK_END}/mandi`;
      const response = await fetch(url);
      
      if (!response.ok) throw new Error(`Server error ${response.status}`);
      const result = await response.json();

      if (result.success && result.records && result.records.length > 0) {
        setLivePrices(result.records);
      } else {
        setLivePrices([]);
        setPricesError("No active market data found for this region today.");
      }
    } catch (error) {
      console.error("Error fetching prices:", error);
      setPricesError("Failed to fetch live prices.");
    } finally {
      setPricesLoading(false);
    }
  };

  useEffect(() => {
    fetchActiveReqs();
    // Poll every 10 seconds for real-time vibe
    const interval = setInterval(fetchActiveReqs, 10000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    fetchPricesByState(selectedState);
  }, [selectedState]);

  const handlePostRequirement = async (e) => {
    e.preventDefault();
    if (!reqCrop || !reqQty) return;
    setIsPosting(true);
    try {
      const user = JSON.parse(localStorage.getItem("user") || "{}");
      const enterpriseName = user.name || "Enterprise Corp";

      const res = await fetch(`${import.meta.env.VITE_BACK_END}/requirements`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cropName: reqCrop,
          quantity: Number(reqQty),
          enterpriseName,
        }),
      });
      if (res.ok) {
        alert(
          "Success! Your crop requirement has been securely broadcasted to all active farmers on the platform.",
        );
        setReqCrop("");
        setReqQty("");
      } else {
        alert("Failed to post requirement.");
      }
    } catch (error) {
      console.error(error);
      alert("Error connecting to server.");
    } finally {
      setIsPosting(false);
      fetchActiveReqs();
    }
  };

  const handleBid = (crop, currentBid) => {
    const newBid = parseFloat((currentBid + 1.5).toFixed(2));
    setBids({ ...bids, [crop]: newBid });
    alert(`Successfully placed bid of ₹${newBid} for ${crop}!`);
  };

  const handleAddColdStorage = (e) => {
    e.preventDefault();
    if (!newColdStorage.name || !newColdStorage.city || !newColdStorage.capacity) return;
    
    const stored = JSON.parse(localStorage.getItem("enterpriseColdStorages") || "[]");
    const newEntry = {
      ...newColdStorage,
      id: Date.now(),
      type: "Enterprise Operated",
    };
    
    localStorage.setItem("enterpriseColdStorages", JSON.stringify([...stored, newEntry]));
    setShowAddColdStorageModal(false);
    setNewColdStorage({
      name: "",
      state: "Telangana",
      city: "",
      address: "",
      contact: "",
      capacity: "",
    });
    alert("Cold Storage successfully published to the Farmer App!");
  };

  const availableStates = ["All India", "Telangana", "Andhra Pradesh", "Maharashtra", "Punjab", "Uttar Pradesh", "Gujarat", "Haryana", "Karnataka", "Tamil Nadu", "Rajasthan"];

  return (
    <div className="min-h-screen bg-gray-50 p-8 flex flex-col items-center font-sans">
      <div className="w-full max-w-7xl mb-10 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
            Enterprise Procurement Hub
          </h1>
          <p className="text-gray-500 mt-2 font-medium">
            AI-Driven Bulk Purchasing & Contract Farming Dashboard
          </p>
        </div>
        <div className="flex items-center gap-4 flex-wrap justify-end">
          <Link
            to="/enterprise/my-appointments"
            className="bg-white border border-gray-200 px-5 py-3 rounded-xl text-gray-700 font-bold hover:bg-gray-50 transition shadow-sm flex items-center gap-2"
          >
            <Clock className="w-5 h-5 text-indigo-600" /> Appointments
          </Link>
          <Link
            to="/enterprise/fertilizers"
            className="bg-white border border-gray-200 px-5 py-3 rounded-xl text-gray-700 font-bold hover:bg-gray-50 transition shadow-sm flex items-center gap-2"
          >
            <Package className="w-5 h-5 text-yellow-600" /> Fertilizers
          </Link>
          <button
            onClick={() => setShowAddColdStorageModal(true)}
            className="bg-gradient-to-r from-cyan-600 to-blue-600 px-5 py-3 rounded-xl text-white font-bold hover:from-cyan-700 hover:to-blue-700 transition shadow-md flex items-center gap-2"
          >
            <Snowflake className="w-5 h-5" /> Add Cold Storage
          </button>
          <div className="bg-white px-6 py-3 rounded-xl shadow-sm border-l-4 border-agri-green flex items-center gap-4 hover:shadow-md transition hidden sm:flex">
            <span className="text-gray-400 font-bold text-xs tracking-wider">
              LIVE MARKET DEMAND
            </span>
            <span className="text-agri-dark font-black text-lg animate-pulse">
              +12% Wheat (Local)
            </span>
          </div>
          <LanguageSwitcher />
          <ProfileDropdown />
        </div>
      </div>

      <div className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Analytics Chart Area -> Replaced with Live Crop Prices */}
        <div className="lg:col-span-2 bg-white rounded-3xl shadow-sm border border-gray-100 p-8 flex flex-col hover:shadow-lg transition relative min-h-[500px]">
          {pricesLoading && (
            <div className="absolute inset-0 bg-white/60 backdrop-blur-[1px] z-10 flex flex-col items-center justify-center gap-3 rounded-3xl">
              <Loader2 className="w-10 h-10 text-agri-green animate-spin" />
              <p className="font-bold text-gray-500">Updating Live Prices...</p>
            </div>
          )}
          
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
              <span className="text-2xl">🌍</span> Live India Market Prices
            </h2>
            <div className="flex items-center gap-4">
              <button
                onClick={() => {
                  fetchPricesByState(selectedState);
                  setIsRefreshing(true);
                  setTimeout(() => setIsRefreshing(false), 1000);
                }}
                className="text-gray-400 hover:text-agri-green transition"
              >
                <RefreshCw
                  className={`w-5 h-5 ${isRefreshing ? "animate-spin text-agri-green" : ""}`}
                />
              </button>
              <select
                value={selectedState}
                onChange={(e) => setSelectedState(e.target.value)}
                className="border-2 border-gray-100 rounded-lg p-2 font-bold text-sm text-gray-800 bg-gray-50 focus:outline-none focus:border-agri-green cursor-pointer"
              >
                {availableStates.map((state) => (
                  <option key={state} value={state}>
                    {state}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
            {pricesError && (
              <div className="bg-red-50 border border-red-100 rounded-2xl p-4 mb-4 flex items-center gap-3 text-red-700">
                <AlertCircle className="w-5 h-5" />
                <span className="font-medium">{pricesError}</span>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {livePrices.length > 0 ? (
                livePrices.map((item, idx) => (
                  <div
                    key={idx}
                    className="bg-gray-50 border border-gray-100 rounded-2xl p-5 flex flex-col hover:border-agri-green/50 hover:bg-green-50/30 transition group shadow-sm"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <span className="font-black text-gray-900 text-base leading-tight">
                        {item.crop}
                        <span className="block text-[10px] text-gray-400 font-bold uppercase tracking-wider mt-1">{item.variety}</span>
                      </span>
                      <span className="text-agri-green font-black text-lg">
                        ₹{item.avg}/q
                      </span>
                    </div>
                    <div className="flex justify-between items-center mt-auto">
                      <div className="flex items-center gap-1.5 text-gray-500 text-[10px] font-bold uppercase tracking-tight">
                        <MapPin className="w-3.5 h-3.5 text-blue-500" />
                        {item.market} ({item.district})
                      </div>
                      <div className="flex items-center gap-1 text-[9px] font-bold text-green-700 bg-green-100 px-2 py-0.5 rounded-md border border-green-200 uppercase tracking-widest">
                        <TrendingUp className="w-2.5 h-2.5" /> LIVE
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                !pricesLoading && (
                  <div className="col-span-2 py-12 text-center text-gray-400 font-bold italic">
                    No active market data found for this region today.
                  </div>
                )
              )}
            </div>

            <div className="mt-6 flex justify-between items-center bg-blue-50/50 p-4 rounded-xl border border-blue-100">
              <p className="text-[10px] font-bold text-blue-800 flex items-center gap-2 uppercase tracking-wider">
                <span className="animate-pulse">📡</span> Connected to Govt. Mandi Data.gov.in
              </p>
              <span className="text-[10px] text-gray-500 font-bold uppercase">
                Last updated: Just now
              </span>
            </div>
          </div>
        </div>

        {/* Side Panel: Contract Match */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 flex flex-col overflow-hidden hover:shadow-lg transition">
          <div className="bg-gradient-to-br from-agri-green to-agri-dark p-6 text-white">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <span>🤝</span> Smart Contract Match
            </h3>
            <p className="text-sm opacity-90 mt-2 font-medium">
              Live responses to your crop requirements from verified farmers.
            </p>
          </div>

          <div className="p-6 flex-1 flex flex-col gap-4 overflow-y-auto w-full max-h-[500px]">
            {activeReqs.length === 0 ? (
              <div className="text-center text-gray-500 py-8 font-bold">
                No active requirements. Broadcast one below!
              </div>
            ) : (
              activeReqs.map((req) => (
                <div
                  key={req._id}
                  className="border border-gray-100 rounded-2xl p-5 flex flex-col gap-3"
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-black text-gray-900 text-lg">
                      {req.cropName}
                    </span>
                    <span className="text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-full font-bold">
                      {req.quantity} Kg Needed
                    </span>
                  </div>

                  {req.responses && req.responses.length > 0 ? (
                    req.responses.map((resp, idx) => (
                      <div
                        key={idx}
                        className="bg-green-50/50 border border-green-200 rounded-xl p-4 mt-2"
                      >
                        <div className="flex justify-between items-center mb-1">
                          <span className="font-bold text-gray-800 text-sm">
                            {resp.farmerName}
                          </span>
                          <span className="text-[10px] text-green-700 font-bold bg-green-100 px-2 py-0.5 rounded-md border border-green-200 uppercase">
                            Match Found
                          </span>
                        </div>
                        <p className="text-xs text-gray-600 mb-3 font-medium">
                          Phone: {resp.farmerPhone}
                        </p>
                        <button
                          onClick={() =>
                            alert(
                              `Contract Proposal intent sent to ${resp.farmerName} for ${req.cropName}!`,
                            )
                          }
                          className="w-full bg-agri-green/10 text-agri-dark font-bold text-xs py-2 rounded-lg hover:bg-agri-green hover:text-white transition"
                        >
                          Initiate Contract & Payment
                        </button>
                      </div>
                    ))
                  ) : (
                    <div className="text-xs text-gray-400 font-medium bg-gray-50 rounded-lg p-3 text-center border border-dashed border-gray-200">
                      Waiting for farmer responses...
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Broadcast Requirement via Form */}
      <div className="w-full max-w-7xl bg-white rounded-3xl shadow-sm border border-gray-100 mt-8 overflow-hidden p-8">
        <div className="flex flex-col md:flex-row gap-8 items-center">
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2 mb-2">
              <span className="text-3xl">📡</span> Broadcast Requirements
            </h2>
            <p className="text-gray-500 font-medium leading-relaxed">
              Instantly notify all verified farmers on the AgriConnect platform
              about your specific bulk crop needs. Our AI will automatically
              suggest your requirement to farmers with matching yields.
            </p>
          </div>
          <div className="flex-1 bg-gray-50 rounded-2xl p-6 border border-gray-100 shadow-inner w-full">
            <form
              onSubmit={handlePostRequirement}
              className="flex flex-col gap-4"
            >
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">
                  Required Crop
                </label>
                <input
                  type="text"
                  value={reqCrop}
                  onChange={(e) => setReqCrop(e.target.value)}
                  placeholder="e.g. Sona Masoori Rice, Tomatoes"
                  className="w-full p-3 rounded-xl border border-gray-200 focus:border-agri-green focus:ring-1 focus:ring-agri-green outline-none font-medium"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">
                  Total Quantity (Kg)
                </label>
                <input
                  type="number"
                  value={reqQty}
                  onChange={(e) => setReqQty(e.target.value)}
                  placeholder="e.g. 5000"
                  className="w-full p-3 rounded-xl border border-gray-200 focus:border-agri-green focus:ring-1 focus:ring-agri-green outline-none font-medium"
                />
              </div>
              <button
                type="submit"
                disabled={isPosting} // Add disabled logic
                className={`w-full py-3 rounded-xl font-bold text-white transition shadow-md flex justify-center items-center gap-2 ${isPosting ? "bg-gray-400" : "bg-agri-green hover:bg-agri-dark hover:-translate-y-0.5"}`}
              >
                {isPosting ? "Broadcasting..." : "Broadcast to Farmers"}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bulk Procurement Table */}
      <div className="w-full max-w-7xl bg-white rounded-3xl shadow-sm border border-gray-100 mt-8 overflow-hidden">
        <div className="p-6 sm:p-8 border-b border-gray-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-gray-50/50">
          <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <span>⚖️</span> Live Bulk Auctions
          </h2>
          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab("LIVE")}
              className={`px-6 py-2 rounded-xl font-bold text-sm transition ${activeTab === "LIVE" ? "bg-red-100 text-red-700 shadow-sm border border-red-200 animate-pulse" : "bg-white text-gray-500 border border-gray-200 hover:bg-gray-50"}`}
            >
              • LIVE NOW
            </button>
            <button
              onClick={() => setActiveTab("UPCOMING")}
              className={`px-6 py-2 rounded-xl font-bold text-sm transition ${activeTab === "UPCOMING" ? "bg-gray-900 text-white" : "bg-white text-gray-500 border border-gray-200 hover:bg-gray-50"}`}
            >
              UPCOMING
            </button>
          </div>
        </div>

        <div className="overflow-x-auto w-full">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-gray-50 text-gray-500 text-sm border-b-2 border-gray-100">
                <th className="p-6 font-bold uppercase tracking-wider">
                  Crop & Origin Region
                </th>
                <th className="p-6 font-bold uppercase tracking-wider text-right">
                  Supply Volume
                </th>
                <th className="p-6 font-bold uppercase tracking-wider text-right">
                  Current Bid
                </th>
                <th className="p-6 font-bold uppercase tracking-wider text-right">
                  Time Remaining
                </th>
                <th className="p-6 font-bold uppercase tracking-wider text-center">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {activeTab === "LIVE" && (
                <>
                  <tr className="hover:bg-gray-50 transition group">
                    <td className="p-6">
                      <div className="font-bold text-gray-900 text-lg">
                        A1 Grade Wheat
                      </div>
                      <div className="text-gray-500 text-sm mt-1 font-medium">
                        Punjab Collective (12 Farmers)
                      </div>
                    </td>
                    <td className="p-6 text-right font-mono font-bold text-gray-700 text-lg">
                      12,000 Kg
                    </td>
                    <td className="p-6 text-right font-black text-agri-green text-xl">
                      ₹{bids.wheat.toFixed(2)}
                    </td>
                    <td className="p-6 text-right text-red-600 font-mono font-bold text-lg">
                      02:14:59
                    </td>
                    <td className="p-6 text-center">
                      <button
                        onClick={() => handleBid("wheat", bids.wheat)}
                        className="bg-gray-900 text-white px-6 py-3 rounded-xl shadow font-bold hover:bg-agri-green hover:shadow-lg transition transform group-hover:scale-105"
                      >
                        Outbid (+₹1.5)
                      </button>
                    </td>
                  </tr>
                  <tr className="hover:bg-gray-50 transition group">
                    <td className="p-6">
                      <div className="font-bold text-gray-900 text-lg">
                        Organic Mangoes
                      </div>
                      <div className="text-gray-500 text-sm mt-1 font-medium">
                        Ratnagiri Export Hub
                      </div>
                    </td>
                    <td className="p-6 text-right font-mono font-bold text-gray-700 text-lg">
                      3,500 Kg
                    </td>
                    <td className="p-6 text-right font-black text-agri-green text-xl">
                      ₹{bids.mangoes.toFixed(2)}
                    </td>
                    <td className="p-6 text-right text-orange-500 font-mono font-bold text-lg">
                      00:08:22
                    </td>
                    <td className="p-6 text-center">
                      <button
                        onClick={() => handleBid("mangoes", bids.mangoes)}
                        className="bg-gray-900 text-white px-6 py-3 rounded-xl shadow font-bold hover:bg-agri-green hover:shadow-lg transition transform group-hover:scale-105"
                      >
                        Outbid (+₹1.5)
                      </button>
                    </td>
                  </tr>
                </>
              )}
              {activeTab === "UPCOMING" && (
                <tr>
                  <td
                    colSpan="5"
                    className="p-12 text-center text-gray-500 font-bold text-lg bg-gray-50"
                  >
                    No upcoming auctions today. Check back tomorrow!
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Cold Storage Modal */}
      {showAddColdStorageModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm transition-opacity"
            onClick={() => setShowAddColdStorageModal(false)}
          ></div>
          <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="bg-gradient-to-r from-cyan-600 to-blue-700 p-6 flex justify-between items-center text-white">
              <h3 className="text-xl font-black flex items-center gap-2">
                <Snowflake className="w-6 h-6" /> Publish Cold Storage Facility
              </h3>
              <button
                onClick={() => setShowAddColdStorageModal(false)}
                className="text-white/80 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-6">
              <form onSubmit={handleAddColdStorage} className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Facility Name</label>
                  <input
                    type="text"
                    required
                    value={newColdStorage.name}
                    onChange={(e) => setNewColdStorage({ ...newColdStorage, name: e.target.value })}
                    className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 outline-none"
                    placeholder="e.g. AgriTech Storage"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1">State</label>
                    <select
                      value={newColdStorage.state}
                      onChange={(e) => setNewColdStorage({ ...newColdStorage, state: e.target.value })}
                      className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 outline-none"
                    >
                      {availableStates.map((st) => (
                        <option key={st} value={st}>{st}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1">City</label>
                    <input
                      type="text"
                      required
                      value={newColdStorage.city}
                      onChange={(e) => setNewColdStorage({ ...newColdStorage, city: e.target.value })}
                      className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 outline-none"
                      placeholder="e.g. Hyderabad"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Total Capacity (MT)</label>
                  <input
                    type="text"
                    required
                    value={newColdStorage.capacity}
                    onChange={(e) => setNewColdStorage({ ...newColdStorage, capacity: e.target.value })}
                    className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 outline-none"
                    placeholder="e.g. 15000 MT"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Local Address</label>
                  <input
                    type="text"
                    required
                    value={newColdStorage.address}
                    onChange={(e) => setNewColdStorage({ ...newColdStorage, address: e.target.value })}
                    className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 outline-none"
                    placeholder="e.g. Plot 45, Phase 2 Industrial Area"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Contact Details</label>
                  <input
                    type="text"
                    required
                    value={newColdStorage.contact}
                    onChange={(e) => setNewColdStorage({ ...newColdStorage, contact: e.target.value })}
                    className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 outline-none"
                    placeholder="e.g. 9988776655"
                  />
                </div>
                <div className="pt-4">
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white font-bold py-3 px-6 rounded-xl transition shadow-md flex justify-center items-center gap-2"
                  >
                    Publish to Farmer App
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EnterpriseDashboard;
