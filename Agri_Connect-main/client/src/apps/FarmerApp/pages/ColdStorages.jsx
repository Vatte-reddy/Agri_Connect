import React, { useState, useEffect } from "react";
import {
  MapPin,
  Search,
  Phone,
  Snowflake,
  FileText,
  Navigation,
  CheckCircle,
  X,
  Calendar,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function ColdStorages() {
  const [selectedState, setSelectedState] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [enterpriseStorages, setEnterpriseStorages] = useState([]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedStorage, setSelectedStorage] = useState(null);
  const [bookingDetails, setBookingDetails] = useState({
    crop: "",
    bags: "",
    date: "",
  });
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const availableCrops = [
    "Wheat",
    "Rice",
    "Maize",
    "Cotton",
    "Sugarcane",
    "Potato",
    "Onion",
    "Tomato",
    "Apples",
  ];

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem("enterpriseColdStorages") || "[]");
      setEnterpriseStorages(stored);
    } catch (e) {
      console.error(e);
    }
  }, []);

  const handleBookSlotClick = (storage) => {
    setSelectedStorage(storage);
    setBookingDetails({ crop: "", bags: "", date: "" });
    setBookingSuccess(false);
    setIsModalOpen(true);
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    if (bookingDetails.crop && bookingDetails.bags && bookingDetails.date) {
      const newBooking = {
        id: Date.now(),
        storageName: selectedStorage.name,
        crop: bookingDetails.crop,
        bags: bookingDetails.bags,
        date: bookingDetails.date,
        status: "Slot Booked",
      };
      
      const existingBookings = JSON.parse(localStorage.getItem("slotBookings") || "[]");
      existingBookings.push(newBooking);
      localStorage.setItem("slotBookings", JSON.stringify(existingBookings));

      setBookingSuccess(true);
      setTimeout(() => {
        setIsModalOpen(false);
        setBookingSuccess(false);
      }, 2000);
    }
  };

  const coldStorages = [
    {
      id: 1,
      name: "FreshLink Cold Chain",
      state: "Delhi",
      city: "New Delhi",
      address: "Azadpur Mandi Road, Industrial Area",
      contact: "011-23456789",
      type: "Government Authorized",
      capacity: "5000 MT",
    },
    {
      id: 2,
      name: "Agri preservation & Cold Storage",
      state: "Telangana",
      city: "Hyderabad",
      address: "Medchal Road, Secunderabad",
      contact: "040-23456781",
      type: "Private / Verified",
      capacity: "10000 MT",
    },
    {
      id: 3,
      name: "Kisan Cold Storage",
      state: "Andhra Pradesh",
      city: "Vijayawada",
      address: "Autonagar",
      contact: "0866-2541234",
      type: "Government Authorized",
      capacity: "8000 MT",
    },
    {
      id: 4,
      name: "MahaAgro Cold Chain",
      state: "Maharashtra",
      city: "Nashik",
      address: "Ozar Industrial Area",
      contact: "0253-2345678",
      type: "Cooperative",
      capacity: "12000 MT",
    },
    {
      id: 5,
      name: "Karnataka Cold Storage Corp",
      state: "Karnataka",
      city: "Hubli",
      address: "APMC Yard, Rayapur",
      contact: "0836-2345678",
      type: "Government",
      capacity: "6000 MT",
    },
    {
      id: 6,
      name: "Punjab Agri Export Cold Storage",
      state: "Punjab",
      city: "Amritsar",
      address: "Majitha Road",
      contact: "0183-2541234",
      type: "Government Authorized",
      capacity: "7500 MT",
    },
    {
      id: 7,
      name: "Gujarat Cold Chain Logistics",
      state: "Gujarat",
      city: "Ahmedabad",
      address: "Sarkhej-Bavla Highway",
      contact: "079-25412345",
      type: "Private / Verified",
      capacity: "15000 MT",
    },
    {
      id: 8,
      name: "Haryana Warehousing Corp",
      state: "Haryana",
      city: "Panipat",
      address: "GT Road",
      contact: "0180-2345678",
      type: "Government",
      capacity: "5500 MT",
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

  const allColdStorages = [...coldStorages, ...enterpriseStorages];

  const filteredStorages = allColdStorages.filter((storage) => {
    const matchesState = selectedState === "All" || storage.state === selectedState;
    const matchesSearch =
      storage.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      storage.city.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesState && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
      <div className="mb-8 border-b border-gray-100 pb-6">
        <h1 className="text-3xl font-black text-gray-900 flex items-center gap-3">
          <Snowflake className="w-8 h-8 text-cyan-600" />
          Verified Cold Storages (India)
        </h1>
        <p className="text-gray-500 font-medium mt-2 max-w-3xl">
          Locate verified government and private cold storages near you. Storing
          your harvest at the right temperature reduces post-harvest losses and
          allows you to sell when market prices are higher.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search by cold storage name or city..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 outline-none transition-all"
              />
            </div>
            <select
              value={selectedState}
              onChange={(e) => setSelectedState(e.target.value)}
              className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 outline-none font-medium min-w-[150px]"
            >
              {states.map((state) => (
                <option key={state} value={state}>
                  {state}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredStorages.length > 0 ? (
              filteredStorages.map((storage) => (
                <div
                  key={storage.id}
                  className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 hover:border-cyan-300 transition-colors group"
                >
                  <div className="flex justify-between items-start mb-3">
                    <span className="bg-cyan-50 text-cyan-700 text-xs font-bold px-2.5 py-1 rounded-md">
                      {storage.type}
                    </span>
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                      {storage.state}
                    </span>
                  </div>
                  <h3 className="font-bold text-lg text-gray-900 mb-1 group-hover:text-cyan-600 transition-colors">
                    {storage.name}
                  </h3>
                  <div className="text-sm text-cyan-700 font-bold mb-3">Capacity: {storage.capacity}</div>
                  <p className="text-sm text-gray-600 flex items-start gap-1.5 mb-2">
                    <MapPin className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
                    <span>
                      {storage.address}, {storage.city}
                    </span>
                  </p>
                  <p className="text-sm text-gray-600 flex items-center gap-1.5 font-medium">
                    <Phone className="w-4 h-4 text-gray-400 shrink-0" />
                    <span>{storage.contact}</span>
                  </p>
                  <div className="mt-4 pt-4 border-t border-gray-50 flex items-center justify-between">
                    <button className="text-cyan-600 text-sm font-bold flex items-center gap-1 hover:text-cyan-700">
                      <Navigation className="w-4 h-4" /> Get Directions
                    </button>
                    <button
                      onClick={() => handleBookSlotClick(storage)}
                      className="bg-cyan-600 hover:bg-cyan-700 text-white text-sm font-bold py-2 px-4 rounded-xl flex items-center gap-2 shadow-sm transition-colors"
                    >
                      <Calendar className="w-4 h-4" /> Slot Booking
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full py-12 text-center text-gray-500 bg-white rounded-2xl border border-gray-100">
                <Snowflake className="w-12 h-12 mx-auto text-gray-300 mb-3" />
                <p className="font-medium">
                  No cold storages found for your search.
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-cyan-50 border border-cyan-100 rounded-3xl p-6">
            <h3 className="font-black text-cyan-900 text-lg flex items-center gap-2 mb-4">
              <FileText className="w-5 h-5" /> Requirements for Storage
            </h3>
            <p className="text-sm text-cyan-800 mb-4 leading-relaxed">
              Proper preparation is key to maintaining quality during cold
              storage. Follow these best practices before storing your crops:
            </p>
            <ul className="space-y-4">
              <li className="flex gap-3 text-sm text-cyan-800">
                <div className="bg-white text-cyan-600 font-black w-6 h-6 rounded-full flex items-center justify-center shrink-0 shadow-sm">
                  1
                </div>
                <span>
                  <strong>Pre-cooling:</strong> Rapidly map field heat from the
                  harvested crops before moving them into the main storage.
                </span>
              </li>
              <li className="flex gap-3 text-sm text-cyan-800">
                <div className="bg-white text-cyan-600 font-black w-6 h-6 rounded-full flex items-center justify-center shrink-0 shadow-sm">
                  2
                </div>
                <span>
                  <strong>Sorting & Grading:</strong> Remove damaged, diseased, or
                  overripe produce to prevent spoilage from spreading.
                </span>
              </li>
              <li className="flex gap-3 text-sm text-cyan-800">
                <div className="bg-white text-cyan-600 font-black w-6 h-6 rounded-full flex items-center justify-center shrink-0 shadow-sm">
                  3
                </div>
                <span>
                  <strong>Packaging:</strong> Use well-ventilated crates, bins, or
                  bags (like jute grids) to allow proper air circulation.
                </span>
              </li>
              <li className="flex gap-3 text-sm text-cyan-800">
                <div className="bg-white text-cyan-600 font-black w-6 h-6 rounded-full flex items-center justify-center shrink-0 shadow-sm">
                  4
                </div>
                <span>
                  <strong>Identify Proper Specs:</strong> Check optimum storage
                  temperature and humidity for your specific crop.
                </span>
              </li>
              <li className="flex gap-3 text-sm text-cyan-800">
                <div className="bg-white text-cyan-600 font-black w-6 h-6 rounded-full flex items-center justify-center shrink-0 shadow-sm">
                  5
                </div>
                <span>
                  <strong>Documentation:</strong> Keep your Aadhaar, yield record,
                  and expected storage duration notes ready for booking.
                </span>
              </li>
            </ul>
          </div>

          <div className="bg-white border border-gray-200 shadow-sm rounded-3xl p-6 text-center">
            <h3 className="font-bold text-gray-900 mb-2">
              Unsure about Storage Feasibility?
            </h3>
            <p className="text-sm text-gray-500 mb-4">
              Use our AI assistant to check if holding your crop in cold storage
              is profitable based on current market trends.
            </p>
            <Link
              to="/farmer/ai/market-prediction"
              className="w-full bg-gray-900 text-white font-bold py-3 rounded-xl hover:bg-black transition-colors flex justify-center items-center gap-2"
            >
              Ask AI Assistant
            </Link>
          </div>
        </div>
      </div>

      {/* Modern Slot Booking Modal */}
      {isModalOpen && selectedStorage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop with backdrop-blur for modern feel */}
          <div
            className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm transition-opacity"
            onClick={() => setIsModalOpen(false)}
          ></div>

          {/* Modal Content */}
          <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden animate-in fade-in zoom-in duration-200">
            {/* Header */}
            <div className="bg-gradient-to-r from-cyan-600 to-blue-700 p-6 flex justify-between items-center text-white">
              <div>
                <h3 className="text-xl font-black flex items-center gap-2">
                  <Calendar className="w-6 h-6" /> Book Storage Slot
                </h3>
                <p className="text-sm font-medium text-cyan-100 mt-1">
                  {selectedStorage.name}
                </p>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-white/80 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6">
              {bookingSuccess ? (
                <div className="flex flex-col items-center justify-center py-8 text-center">
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-4">
                    <CheckCircle className="w-10 h-10 text-green-500" />
                  </div>
                  <h4 className="text-2xl font-black text-gray-900 mb-2">
                    Booking Confirmed!
                  </h4>
                  <p className="text-gray-500 font-medium">
                    Your slot has been successfully reserved. Our team will
                    contact you shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleBookingSubmit} className="space-y-5">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      Select Crop Product
                    </label>
                    <select
                      required
                      value={bookingDetails.crop}
                      onChange={(e) =>
                        setBookingDetails({
                          ...bookingDetails,
                          crop: e.target.value,
                        })
                      }
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 outline-none font-medium text-gray-700 transition-all appearance-none"
                    >
                      <option value="" disabled>
                        Choose crop to store...
                      </option>
                      {availableCrops.map((crop) => (
                        <option key={crop} value={crop}>
                          {crop}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      Expected Deposit Quantity (Bags)
                    </label>
                    <input
                      type="number"
                      required
                      min="1"
                      placeholder="e.g., 50"
                      value={bookingDetails.bags}
                      onChange={(e) =>
                        setBookingDetails({
                          ...bookingDetails,
                          bags: e.target.value,
                        })
                      }
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 outline-none font-medium text-gray-700 transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      Drop-off Date
                    </label>
                    <input
                      type="date"
                      required
                      value={bookingDetails.date}
                      onChange={(e) =>
                        setBookingDetails({
                          ...bookingDetails,
                          date: e.target.value,
                        })
                      }
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 outline-none font-medium text-gray-700 transition-all"
                    />
                    <p className="text-xs text-gray-500 mt-2 font-medium">
                      Select the scheduled date for dropping off your crops.
                    </p>
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white font-bold py-3.5 px-6 rounded-xl transition shadow-md shadow-blue-500/20 active:scale-[0.98] transform"
                    >
                      Reserve Storage Slot
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
