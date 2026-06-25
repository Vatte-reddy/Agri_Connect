import React, { useState } from "react";
import {
  MapPin,
  Search,
  Phone,
  Beaker,
  FileText,
  CheckCircle,
  Navigation,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function SoilTestingLabs() {
  const [selectedState, setSelectedState] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const soilLabs = [
    {
      id: 1,
      name: "IARI Soil Testing Laboratory",
      state: "Delhi",
      city: "New Delhi",
      address:
        "Division of Soil Science and Agricultural Chemistry, ICAR-IARI, Pusa",
      contact: "011-25841494",
      type: "Government / ICAR",
    },
    {
      id: 2,
      name: "Soil Testing Laboratory, Rajendranagar",
      state: "Telangana",
      city: "Hyderabad",
      address: "Agriculture Research Institute, Rajendranagar",
      contact: "040-24015011",
      type: "Government",
    },
    {
      id: 3,
      name: "Regional Soil Testing Laboratory",
      state: "Andhra Pradesh",
      city: "Guntur",
      address: "Old Mirchi Yard, Guntur",
      contact: "0863-2234511",
      type: "Government",
    },
    {
      id: 4,
      name: "NBSS&LUP Regional Centre",
      state: "Maharashtra",
      city: "Nagpur",
      address:
        "National Bureau of Soil Survey and Land Use Planning, Amravati Road",
      contact: "0712-2500386",
      type: "ICAR Institute",
    },
    {
      id: 5,
      name: "Soil Health Centre, UAS",
      state: "Karnataka",
      city: "Bengaluru",
      address: "University of Agricultural Sciences, GKVK Campus",
      contact: "080-23330153",
      type: "University / Govt",
    },
    {
      id: 6,
      name: "State Soil Testing Laboratory",
      state: "Punjab",
      city: "Ludhiana",
      address: "Punjab Agricultural University (PAU) Campus",
      contact: "0161-2401960",
      type: "University / Govt",
    },
    {
      id: 7,
      name: "Soil Testing Laboratory",
      state: "Gujarat",
      city: "Gandhinagar",
      address: "Directorate of Agriculture, Krishi Bhavan",
      contact: "079-23256031",
      type: "Government",
    },
    {
      id: 8,
      name: "Central Soil Salinity Research Institute",
      state: "Haryana",
      city: "Karnal",
      address: "Kachhwa Road, Karnal",
      contact: "0184-2290501",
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

  const filteredLabs = soilLabs.filter((lab) => {
    const matchesState = selectedState === "All" || lab.state === selectedState;
    const matchesSearch =
      lab.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lab.city.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesState && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
      <div className="mb-8 border-b border-gray-100 pb-6">
        <h1 className="text-3xl font-black text-gray-900 flex items-center gap-3">
          <Beaker className="w-8 h-8 text-green-600" />
          Soil Testing Laboratories (India)
        </h1>
        <p className="text-gray-500 font-medium mt-2 max-w-3xl">
          Find authorized government and ICAR soil testing laboratories near
          you. Regular soil testing helps optimize fertilizer use, increase crop
          yield, and maintain soil health.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search by lab name or city..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none transition-all"
              />
            </div>
            <select
              value={selectedState}
              onChange={(e) => setSelectedState(e.target.value)}
              className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none font-medium min-w-[150px]"
            >
              {states.map((state) => (
                <option key={state} value={state}>
                  {state}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredLabs.length > 0 ? (
              filteredLabs.map((lab) => (
                <div
                  key={lab.id}
                  className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 hover:border-green-300 transition-colors group"
                >
                  <div className="flex justify-between items-start mb-3">
                    <span className="bg-green-50 text-green-700 text-xs font-bold px-2.5 py-1 rounded-md">
                      {lab.type}
                    </span>
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                      {lab.state}
                    </span>
                  </div>
                  <h3 className="font-bold text-lg text-gray-900 mb-1 group-hover:text-green-600 transition-colors">
                    {lab.name}
                  </h3>
                  <p className="text-sm text-gray-600 flex items-start gap-1.5 mb-2 mt-3">
                    <MapPin className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
                    <span>
                      {lab.address}, {lab.city}
                    </span>
                  </p>
                  <p className="text-sm text-gray-600 flex items-center gap-1.5 font-medium">
                    <Phone className="w-4 h-4 text-gray-400 shrink-0" />
                    <span>{lab.contact}</span>
                  </p>
                  <div className="mt-4 pt-4 border-t border-gray-50 flex items-center justify-between">
                    <button 
                      onClick={() => window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(lab.name + ' ' + lab.address + ' ' + lab.city)}`, '_blank')}
                      className="text-green-600 text-sm font-bold flex items-center gap-1 hover:text-green-700"
                    >
                      <Navigation className="w-4 h-4" /> Get Directions
                    </button>
                    <a 
                      href={`tel:${lab.contact.replace(/\D/g, '')}`}
                      className="bg-green-50 hover:bg-green-100 text-green-700 text-sm font-bold py-2 px-4 rounded-xl flex items-center gap-2 transition-colors border border-green-200"
                    >
                      <Phone className="w-4 h-4" /> Call Lab
                    </a>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full py-12 text-center text-gray-500 bg-white rounded-2xl border border-gray-100">
                <Beaker className="w-12 h-12 mx-auto text-gray-300 mb-3" />
                <p className="font-medium">
                  No laboratories found for your search.
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-green-50 border border-green-100 rounded-3xl p-6">
            <h3 className="font-black text-green-900 text-lg flex items-center gap-2 mb-4">
              <FileText className="w-5 h-5" /> Requirements for Testing
            </h3>
            <p className="text-sm text-green-800 mb-4 leading-relaxed">
              To get accurate results, you must collect the soil sample
              properly. Here are the required things to do:
            </p>
            <ul className="space-y-4">
              <li className="flex gap-3 text-sm text-green-800">
                <div className="bg-white text-green-600 font-black w-6 h-6 rounded-full flex items-center justify-center shrink-0 shadow-sm">
                  1
                </div>
                <span>
                  <strong>Tools required:</strong> Khurpi (trowel), spade, clean
                  bucket, and polythene bags.
                </span>
              </li>
              <li className="flex gap-3 text-sm text-green-800">
                <div className="bg-white text-green-600 font-black w-6 h-6 rounded-full flex items-center justify-center shrink-0 shadow-sm">
                  2
                </div>
                <span>
                  <strong>Depth of sampling:</strong> 0-15 cm (6 inches) for
                  field crops and 0-30 cm for deep-rooted crops.
                </span>
              </li>
              <li className="flex gap-3 text-sm text-green-800">
                <div className="bg-white text-green-600 font-black w-6 h-6 rounded-full flex items-center justify-center shrink-0 shadow-sm">
                  3
                </div>
                <span>
                  <strong>V-Shape Cut:</strong> Make a V-shaped cut and scrape
                  uniform 1-inch thick soil from top to bottom.
                </span>
              </li>
              <li className="flex gap-3 text-sm text-green-800">
                <div className="bg-white text-green-600 font-black w-6 h-6 rounded-full flex items-center justify-center shrink-0 shadow-sm">
                  4
                </div>
                <span>
                  <strong>Amount needed:</strong> Collect from 8-10 spots, mix
                  thoroughly, quarter it, and keep about{" "}
                  <strong>500 grams</strong>.
                </span>
              </li>
              <li className="flex gap-3 text-sm text-green-800">
                <div className="bg-white text-green-600 font-black w-6 h-6 rounded-full flex items-center justify-center shrink-0 shadow-sm">
                  5
                </div>
                <span>
                  <strong>Labeling:</strong> Attach a clean label with Name,
                  Village, Survey No., and Previous Crop.
                </span>
              </li>
            </ul>
          </div>

          <div className="bg-white border border-gray-200 shadow-sm rounded-3xl p-6 text-center">
            <h3 className="font-bold text-gray-900 mb-2">
              Need Help Identifying Your Soil Type?
            </h3>
            <p className="text-sm text-gray-500 mb-4">
              Use our AI assistant to understand your soil health based on
              visual signs.
            </p>
            <Link
              to="/farmer/ai/crop-guidance"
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
