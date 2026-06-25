import React, { useState } from "react";
import {
  MapPin,
  Search,
  Phone,
  Leaf,
  FileText,
  Navigation,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function SeedTestingCenters() {
  const [selectedState, setSelectedState] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const seedLabs = [
    {
      id: 1,
      name: "Central Seed Testing Laboratory",
      state: "Delhi",
      city: "New Delhi",
      address: "Division of Seed Science and Technology, IARI-Pusa",
      contact: "011-25841492",
      type: "Central Govt / ICAR",
    },
    {
      id: 2,
      name: "State Seed Testing Laboratory",
      state: "Telangana",
      city: "Hyderabad",
      address: "Agriculture Research Institute, Rajendranagar",
      contact: "040-24015011",
      type: "State Govt",
    },
    {
      id: 3,
      name: "AP State Seed Certification Agency",
      state: "Andhra Pradesh",
      city: "Guntur",
      address: "Old Mirchi Yard Campus, Guntur",
      contact: "0863-2234511",
      type: "State Govt",
    },
    {
      id: 4,
      name: "State Seed Testing Laboratory",
      state: "Maharashtra",
      city: "Pune",
      address: "Directorate of Agriculture, Shivajinagar",
      contact: "020-25612345",
      type: "State Govt",
    },
    {
      id: 5,
      name: "KSSC Seed Testing Laboratory",
      state: "Karnataka",
      city: "Bengaluru",
      address: "Karnataka State Seeds Corporation, Bellary Road",
      contact: "080-23415678",
      type: "Govt Corporation",
    },
    {
      id: 6,
      name: "Punjab State Seed Certification Authority",
      state: "Punjab",
      city: "Mohali",
      address: "Phase 1, Industrial Area, Mohali",
      contact: "0172-2212345",
      type: "State Authority",
    },
    {
      id: 7,
      name: "Gujarat State Seed Corporation",
      state: "Gujarat",
      city: "Gandhinagar",
      address: "Krishi Bhavan, Sector 10A",
      contact: "079-23256031",
      type: "State Govt",
    },
    {
      id: 8,
      name: "Haryana State Seed Certification Agency",
      state: "Haryana",
      city: "Panchkula",
      address: "Sector 21, Panchkula",
      contact: "0172-2567890",
      type: "State Authority",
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

  const filteredLabs = seedLabs.filter((lab) => {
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
          <Leaf className="w-8 h-8 text-blue-600" />
          Seed Testing Centers (India)
        </h1>
        <p className="text-gray-500 font-medium mt-2 max-w-3xl">
          Find authorized government seed testing laboratories to ensure the
          purity, germination rate, and viability of your seeds before sowing.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search by center name or city..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
              />
            </div>
            <select
              value={selectedState}
              onChange={(e) => setSelectedState(e.target.value)}
              className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none font-medium min-w-[150px]"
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
                  className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 hover:border-blue-300 transition-colors group"
                >
                  <div className="flex justify-between items-start mb-3">
                    <span className="bg-blue-50 text-blue-700 text-xs font-bold px-2.5 py-1 rounded-md">
                      {lab.type}
                    </span>
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                      {lab.state}
                    </span>
                  </div>
                  <h3 className="font-bold text-lg text-gray-900 mb-1 group-hover:text-blue-600 transition-colors">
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
                  <div className="mt-4 pt-4 border-t border-gray-50">
                    <button className="text-blue-600 text-sm font-bold flex items-center gap-1 hover:text-blue-700">
                      <Navigation className="w-4 h-4" /> Get Directions
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full py-12 text-center text-gray-500 bg-white rounded-2xl border border-gray-100">
                <Leaf className="w-12 h-12 mx-auto text-gray-300 mb-3" />
                <p className="font-medium">No centers found for your search.</p>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-blue-50 border border-blue-100 rounded-3xl p-6">
            <h3 className="font-black text-blue-900 text-lg flex items-center gap-2 mb-4">
              <FileText className="w-5 h-5" /> Requirements for Seed Testing
            </h3>
            <p className="text-sm text-blue-800 mb-4 leading-relaxed">
              Proper sampling is crucial for accurate seed quality analysis.
              Follow these steps when submitting your sample:
            </p>
            <ul className="space-y-4">
              <li className="flex gap-3 text-sm text-blue-800">
                <div className="bg-white text-blue-600 font-black w-6 h-6 rounded-full flex items-center justify-center shrink-0 shadow-sm">
                  1
                </div>
                <span>
                  <strong>Sample Size:</strong> Provide 1000g for large seeds
                  (wheat, paddy, maize) or 100g for small seeds (mustard,
                  bajra).
                </span>
              </li>
              <li className="flex gap-3 text-sm text-blue-800">
                <div className="bg-white text-blue-600 font-black w-6 h-6 rounded-full flex items-center justify-center shrink-0 shadow-sm">
                  2
                </div>
                <span>
                  <strong>Random Sampling:</strong> Ensure the sample represents
                  the entire lot. Mix portions taken from different bags or
                  parts of the pile.
                </span>
              </li>
              <li className="flex gap-3 text-sm text-blue-800">
                <div className="bg-white text-blue-600 font-black w-6 h-6 rounded-full flex items-center justify-center shrink-0 shadow-sm">
                  3
                </div>
                <span>
                  <strong>Packaging:</strong> Pack your seed sample in a clean,
                  dry cloth bag or a thick paper bag (do not use plastic to
                  prevent moisture buildup).
                </span>
              </li>
              <li className="flex gap-3 text-sm text-blue-800">
                <div className="bg-white text-blue-600 font-black w-6 h-6 rounded-full flex items-center justify-center shrink-0 shadow-sm">
                  4
                </div>
                <span>
                  <strong>Labeling:</strong> Include your Name, Address, Crop
                  Name, Variety, Lot Number, and Date of Sampling.
                </span>
              </li>
              <li className="flex gap-3 text-sm text-blue-800">
                <div className="bg-white text-blue-600 font-black w-6 h-6 rounded-full flex items-center justify-center shrink-0 shadow-sm">
                  5
                </div>
                <span>
                  <strong>Tests Performed:</strong> Physical purity, standard
                  germination, moisture content, and weed seed presence.
                </span>
              </li>
            </ul>
          </div>

          <div className="bg-white border border-gray-200 shadow-sm rounded-3xl p-6 text-center">
            <h3 className="font-bold text-gray-900 mb-2">
              Need Help Choosing the Right Seeds?
            </h3>
            <p className="text-sm text-gray-500 mb-4">
              Ask our AI assistant which seed varieties work best for your
              region and season.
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
