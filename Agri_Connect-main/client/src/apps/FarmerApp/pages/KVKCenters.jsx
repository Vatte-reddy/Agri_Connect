import React, { useState } from "react";
import {
  MapPin,
  Search,
  Phone,
  Users,
  FileText,
  Navigation,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function KVKCenters() {
  const [selectedState, setSelectedState] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const kvkCenters = [
    {
      id: 1,
      name: "KVK Delhi",
      state: "Delhi",
      city: "Ujwa",
      address: "Krishi Vigyan Kendra, NAFED Complex, Ujwa",
      contact: "011-2801522",
      type: "ICAR Institute",
    },
    {
      id: 2,
      name: "KVK Rangareddy",
      state: "Telangana",
      city: "Hayathnagar",
      address: "CRIDA, Santoshnagar, Hayathnagar",
      contact: "040-24530161",
      type: "ICAR Institute",
    },
    {
      id: 3,
      name: "KVK Guntur",
      state: "Andhra Pradesh",
      city: "Lam",
      address: "Agricultural Research Station campus, Lam",
      contact: "0863-2524017",
      type: "State Agricultural University",
    },
    {
      id: 4,
      name: "KVK Pune",
      state: "Maharashtra",
      city: "Baramati",
      address: "Agricultural Development Trust, Shardanagar, Baramati",
      contact: "02112-255227",
      type: "NGO",
    },
    {
      id: 5,
      name: "KVK Bengaluru Rural",
      state: "Karnataka",
      city: "Doddaballapur",
      address: "ICAR-KVK, Hadonahalli, Doddaballapur",
      contact: "080-27652093",
      type: "ICAR Institute",
    },
    {
      id: 6,
      name: "KVK Ludhiana",
      state: "Punjab",
      city: "Ludhiana",
      address: "Punjab Agricultural University Campus",
      contact: "0161-2401960",
      type: "State Agricultural University",
    },
    {
      id: 7,
      name: "KVK Gandhinagar",
      state: "Gujarat",
      city: "Randheja",
      address: "Krishi Vigyan Kendra, Randheja",
      contact: "079-23973123",
      type: "State Agricultural University",
    },
    {
      id: 8,
      name: "KVK Karnal",
      state: "Haryana",
      city: "NDRI Karnal",
      address: "National Dairy Research Institute Campus",
      contact: "0184-2252800",
      type: "ICAR Institute",
    },
  ];

  const states = [
    "All",
    "Delhi",
    "Telangana",
    "Andhra Pradesh",
    "Maharashtra",
    "Karnataka",
    "Punjab",
    "Gujarat",
    "Haryana",
  ];

  const filteredCenters = kvkCenters.filter((center) => {
    const matchesState = selectedState === "All" || center.state === selectedState;
    const matchesSearch =
      center.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      center.city.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesState && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
      <div className="mb-8 border-b border-gray-100 pb-6">
        <h1 className="text-3xl font-black text-gray-900 flex items-center gap-3">
          <Users className="w-8 h-8 text-orange-600" />
          Krishi Vigyan Kendras (KVK)
        </h1>
        <p className="text-gray-500 font-medium mt-2 max-w-3xl">
          Connect with nearby KVK Centers for scientific advice, new technologies,
          and capacity-building programs designed to help farmers improve yield
          and farm resilience.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search by KVK name or city..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all"
              />
            </div>
            <select
              value={selectedState}
              onChange={(e) => setSelectedState(e.target.value)}
              className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none font-medium min-w-[150px]"
            >
              {states.map((state) => (
                <option key={state} value={state}>
                  {state}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredCenters.length > 0 ? (
              filteredCenters.map((center) => (
                <div
                  key={center.id}
                  className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 hover:border-orange-300 transition-colors group"
                >
                  <div className="flex justify-between items-start mb-3">
                    <span className="bg-orange-50 text-orange-700 text-xs font-bold px-2.5 py-1 rounded-md">
                      {center.type}
                    </span>
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                      {center.state}
                    </span>
                  </div>
                  <h3 className="font-bold text-lg text-gray-900 mb-1 group-hover:text-orange-600 transition-colors">
                    {center.name}
                  </h3>
                  <p className="text-sm text-gray-600 flex items-start gap-1.5 mb-2 mt-3">
                    <MapPin className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
                    <span>
                      {center.address}, {center.city}
                    </span>
                  </p>
                  <p className="text-sm text-gray-600 flex items-center gap-1.5 font-medium">
                    <Phone className="w-4 h-4 text-gray-400 shrink-0" />
                    <span>{center.contact}</span>
                  </p>
                  <div className="mt-4 pt-4 border-t border-gray-50">
                    <button className="text-orange-600 text-sm font-bold flex items-center gap-1 hover:text-orange-700">
                      <Navigation className="w-4 h-4" /> Get Directions
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full py-12 text-center text-gray-500 bg-white rounded-2xl border border-gray-100">
                <Users className="w-12 h-12 mx-auto text-gray-300 mb-3" />
                <p className="font-medium">
                  No KVK Centers found for your search.
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-orange-50 border border-orange-100 rounded-3xl p-6">
            <h3 className="font-black text-orange-900 text-lg flex items-center gap-2 mb-4">
              <FileText className="w-5 h-5" /> Benefits of Visiting KVKs
            </h3>
            <p className="text-sm text-orange-800 mb-4 leading-relaxed">
              KVKs offer frontline extension, capacity building, and applied
              research to help modern farmers:
            </p>
            <ul className="space-y-4">
              <li className="flex gap-3 text-sm text-orange-800">
                <div className="bg-white text-orange-600 font-black w-6 h-6 rounded-full flex items-center justify-center shrink-0 shadow-sm">
                  1
                </div>
                <span>
                  <strong>Technology Transfer:</strong> Learn about the latest
                  sustainable agriculture methods and smart farming tech.
                </span>
              </li>
              <li className="flex gap-3 text-sm text-orange-800">
                <div className="bg-white text-orange-600 font-black w-6 h-6 rounded-full flex items-center justify-center shrink-0 shadow-sm">
                  2
                </div>
                <span>
                  <strong>Training Programs:</strong> Participate in workshops on
                  pesticide management, modern machinery, and processing.
                </span>
              </li>
              <li className="flex gap-3 text-sm text-orange-800">
                <div className="bg-white text-orange-600 font-black w-6 h-6 rounded-full flex items-center justify-center shrink-0 shadow-sm">
                  3
                </div>
                <span>
                  <strong>Demonstration Fields:</strong> Observe experimental fields
                  that prove results for specific crop varieties.
                </span>
              </li>
              <li className="flex gap-3 text-sm text-orange-800">
                <div className="bg-white text-orange-600 font-black w-6 h-6 rounded-full flex items-center justify-center shrink-0 shadow-sm">
                  4
                </div>
                <span>
                  <strong>Expert Guidance:</strong> Get 1-on-1 consultations with
                  senior agricultural scientists and agronomists.
                </span>
              </li>
            </ul>
          </div>

          <div className="bg-white border border-gray-200 shadow-sm rounded-3xl p-6 text-center">
            <h3 className="font-bold text-gray-900 mb-2">
              Want Instant Agricultural Advice?
            </h3>
            <p className="text-sm text-gray-500 mb-4">
              Explore Govt Schemes or ask our AI assistant for immediate help
              managing diseases or choosing your next crop.
            </p>
            <Link
              to="/farmer/ai/govt-schemes"
              className="w-full bg-gray-900 text-white font-bold py-3 rounded-xl hover:bg-black transition-colors flex justify-center items-center gap-2"
            >
              Ask AI Assistant
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
