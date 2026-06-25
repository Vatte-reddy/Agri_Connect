import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Tractor,
  Search,
  Filter,
  MapPin,
  Star,
  Clock,
  CheckCircle2,
  Phone,
  Calendar,
  Plus,
  X,
  Upload,
  Trash2,
} from "lucide-react";

// Mock data for equipment
const initialEquipment = [
  {
    id: 1,
    name: "Heavy Duty Rotavator",
    category: "Implements",
    owner: "Ramesh Kumar",
    phone: "+91 98765 43210",
    distance: "2.4 km away",
    price: 300,
    unit: "per hour",
    rating: 4.8,
    reviews: 124,
    status: "Available Now",
    image: "/assets/equipment/heavy_duty_rotavator.png",
    color: "from-red-500 to-red-600",
  },
  {
    id: 2,
    name: "Power Reaper",
    category: "Harvesters",
    owner: "Suresh Reddy",
    phone: "+91 91234 56789",
    distance: "5.1 km away",
    price: 500,
    unit: "per hour",
    rating: 4.9,
    reviews: 89,
    status: "In Use (Available in 2h)",
    image: "/assets/equipment/power_reaper.png",
    color: "from-green-500 to-green-600",
  },
  {
    id: 3,
    name: "Kisan Tools Battery Sprayer",
    category: "Implements",
    owner: "Venkatesh",
    phone: "+91 99887 76655",
    distance: "1.2 km away",
    price: 150,
    unit: "per day",
    rating: 4.5,
    reviews: 45,
    status: "Available Now",
    image: "/assets/equipment/kisan_battery_sprayer.png",
    color: "from-blue-500 to-blue-600",
  },
  {
    id: 4,
    name: "Trailed Boom Sprayer",
    category: "Advanced Tech",
    owner: "Prakash Patel",
    phone: "+91 98765 12345",
    distance: "3.8 km away",
    price: 450,
    unit: "per hour",
    rating: 4.7,
    reviews: 210,
    status: "Available Now",
    image: "/assets/equipment/tractor_boom_sprayer.png",
    color: "from-indigo-500 to-indigo-600",
  },
  {
    id: 5,
    name: "Automatic Seed Drill",
    category: "Implements",
    owner: "Kisan Seva Kendra",
    phone: "+91 90000 11111",
    distance: "4.5 km away",
    price: 400,
    unit: "per hour",
    rating: 4.6,
    reviews: 67,
    status: "Maintenance",
    image:
      "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&q=80&w=800",
    color: "from-orange-500 to-orange-600",
  },
  {
    id: 6,
    name: "Pesticide Spraying Drone",
    category: "Advanced Tech",
    owner: "AeroFarms India",
    phone: "+91 88888 22222",
    distance: "12 km away",
    price: 600,
    unit: "per acre",
    rating: 5.0,
    reviews: 32,
    status: "Available Tomorrow",
    image:
      "https://images.unsplash.com/photo-1557997380-60b6ae20531b?auto=format&fit=crop&q=80&w=800",
    color: "from-teal-500 to-teal-600",
  },
];

export default function EquipmentRental() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [equipmentList, setEquipmentList] = useState(initialEquipment);
  const [loading, setLoading] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newEquipment, setNewEquipment] = useState({
    name: "",
    category: "Tractors",
    price: "",
    unit: "per hour",
  });
  const [imagePreview, setImagePreview] = useState(null);

  const fetchEquipments = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${import.meta.env.VITE_BACK_END}/equipments`);
      if (res.ok) {
        const globalEquipments = await res.json();
        // Merge with initial mock equipment for a full UI experience
        setEquipmentList([...globalEquipments, ...initialEquipment]);
      }
    } catch (e) {
      console.error("Failed to fetch equipments", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEquipments();
    const userData = JSON.parse(localStorage.getItem("user") || "{}");
    setCurrentUser(userData);
  }, []);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddEquipment = async (e) => {
    e.preventDefault();
    if (!newEquipment.name || !newEquipment.price || !imagePreview) {
      alert("Please fill all required fields and upload an image.");
      return;
    }

    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please login to post equipment.");
      return;
    }
    
    try {
      const res = await fetch(`${import.meta.env.VITE_BACK_END}/equipments`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
          ...newEquipment,
          image: imagePreview
        })
      });

      if (res.ok) {
        alert("Equipment successfully published to all farmers!");
        fetchEquipments();
        setIsAddModalOpen(false);
        setNewEquipment({ name: "", category: "Tractors", price: "", unit: "per hour" });
        setImagePreview(null);
      } else {
        const err = await res.json();
        alert(`Failed: ${err.error || 'Server error'}`);
      }
    } catch (error) {
      console.error(error);
      alert("Error connecting to server.");
    }
  };

  const categories = [
    "All",
    ...Array.from(new Set(initialEquipment.map((e) => e.category))),
  ];

  // Simulating live availability updates
  useEffect(() => {
    const interval = setInterval(() => {
      setEquipmentList((prev) =>
        prev.map((item) => {
          // Only simulate for mock items (with numeric IDs)
          if (typeof item.id === 'number' && Math.random() > 0.85) {
            // 15% chance to change status
            const statuses = [
              "Available Now",
              "In Use (Available in 1h)",
              "In Use (Available in 2h)",
              "Available Tomorrow",
            ];
            const currentIdx = statuses.indexOf(item.status);
            const newStatus =
              item.status === "Maintenance"
                ? "Maintenance"
                : statuses[Math.floor(Math.random() * statuses.length)];
            return { ...item, status: newStatus };
          }
          return item;
        }),
      );
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const filteredEquipment = equipmentList.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.owner.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleRent = (item) => {
    const user = JSON.parse(localStorage.getItem("user") || '{"name":"Local Farmer"}');
    const newReq = {
      id: Date.now(),
      equipmentName: item.name,
      ownerName: item.owner,
      requesterName: user.name,
      status: "Pending Approval",
      date: new Date().toLocaleDateString(),
      price: item.price,
      unit: item.unit
    };
    
    const savedReqs = JSON.parse(localStorage.getItem("rentalRequests") || "[]");
    localStorage.setItem("rentalRequests", JSON.stringify([newReq, ...savedReqs]));

    if (item.status.includes("Available Now")) {
      alert(
        `Successfully sent rental request to ${item.owner} for ${item.name}. They will contact you shortly.`,
      );
    } else {
      alert(
        `You have requested to schedule ${item.name} for later. ${item.owner} will confirm the booking.`,
      );
    }
  };

  const handleRemoveEquipment = async (id) => {
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      const res = await fetch(`${import.meta.env.VITE_BACK_END}/equipments/${id}`, {
        method: "DELETE",
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });

      if (res.ok) {
        alert("Listing removed successfully.");
        fetchEquipments();
      }
    } catch (error) {
      console.error(error);
      alert("Error removing listing.");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-8 text-gray-900 font-sans min-h-[calc(100vh-100px)] flex flex-col">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div className="flex items-center gap-4">
          <Link
            to="/farmer/dashboard"
            className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500"
          >
            <ArrowLeft className="w-6 h-6" />
          </Link>
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-indigo-700 flex items-center justify-center text-white shadow-xl shadow-indigo-500/20">
            <Tractor className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight flex items-center gap-2">
              Machinery Rental Hub
              <span className="bg-indigo-100 text-indigo-700 text-[10px] uppercase font-black px-2 py-0.5 rounded-full tracking-widest flex items-center gap-1 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></span>
                Live Tracking
              </span>
            </h1>
            <p className="text-gray-500 font-medium text-sm mt-1">
              Find, book, and rent tractors, harvesters, and drones from nearby
              farmers instantly.
            </p>
          </div>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-2xl font-bold shadow-xl shadow-indigo-500/20 transition-all flex items-center gap-2 mt-4 sm:mt-0 shrink-0"
        >
          <Plus className="w-5 h-5" />
          List Your Equipment
        </button>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="flex-1 relative">
          <Search className="w-5 h-5 text-gray-400 absolute left-5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search for tractors, harvesters, or owners..."
            className="w-full bg-white border border-gray-200 rounded-2xl py-4 pl-14 pr-6 font-medium text-gray-700 outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all shadow-sm text-base md:text-lg"
          />
        </div>

        <div className="relative shrink-0">
          <Filter className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full md:w-auto appearance-none bg-white border border-gray-200 rounded-2xl py-4 pl-12 pr-12 font-bold text-gray-700 outline-none cursor-pointer hover:border-gray-300 shadow-sm transition-colors text-base focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Equipment Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredEquipment.length > 0 ? (
          filteredEquipment.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 flex flex-col group hover:shadow-xl hover:border-indigo-200 transition-all duration-300 transform hover:-translate-y-1"
            >
              {/* Image Section */}
              <div className="h-48 w-full relative overflow-hidden bg-gray-100">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />

                {/* Status Badge */}
                <div className="absolute top-4 left-4">
                  {item.status.includes("Available Now") ? (
                    <span className="flex items-center gap-1.5 text-xs font-bold text-white bg-green-500/90 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
                      Available Now
                    </span>
                  ) : item.status.includes("In Use") ? (
                    <span className="flex items-center gap-1.5 text-xs font-bold text-gray-900 bg-yellow-400/90 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-sm">
                      <Clock className="w-3 h-3" />
                      {item.status}
                    </span>
                  ) : item.status === "Maintenance" ? (
                    <span className="flex items-center gap-1.5 text-xs font-bold text-white bg-red-500/90 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-sm">
                      Maintenance
                    </span>
                  ) : (
                    <span className="flex items-center gap-1.5 text-xs font-bold text-indigo-900 bg-indigo-100/90 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-sm border border-indigo-200">
                      <Calendar className="w-3 h-3" />
                      {item.status}
                    </span>
                  )}
                </div>

                {/* Category Badge */}
                <span className="absolute bottom-4 right-4 text-[10px] font-black uppercase tracking-widest text-white bg-black/50 backdrop-blur-sm px-2.5 py-1 rounded-md">
                  {item.category}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-black text-xl text-gray-900 tracking-tight leading-tight line-clamp-1">
                    {item.name}
                  </h3>
                  <div className="flex items-center gap-1 bg-yellow-50 text-yellow-700 px-2 py-0.5 rounded-md border border-yellow-100 shrink-0">
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <span className="text-xs font-bold">{item.rating}</span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-sm font-medium text-gray-500 mb-4">
                  <MapPin className="w-4 h-4 text-indigo-400" />
                  {item.distance}
                </div>

                <div className="bg-gray-50 rounded-xl p-4 border border-gray-100 mb-6 flex-1">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-widest block">
                      Hourly Rate
                    </span>
                    <span className="text-xl font-black text-indigo-600 tracking-tight">
                      ₹{item.price}
                      <span className="text-xs font-bold text-gray-500">
                        {" "}
                        {item.unit}
                      </span>
                    </span>
                  </div>

                  <div className="h-px w-full bg-gray-200 mb-3"></div>

                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold text-gray-800 block">
                        {item.owner}
                      </span>
                      <span className="text-[10px] font-bold text-gray-400 flex items-center gap-1 mt-0.5">
                        <CheckCircle2 className="w-3 h-3 text-green-500" />{" "}
                        Verified Owner
                      </span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <button
                    className="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 hover:bg-indigo-100 hover:text-indigo-700 transition-colors shrink-0 shadow-sm border border-indigo-100"
                    onClick={() =>
                      alert(`Calling ${item.owner} at ${item.phone}`)
                    }
                  >
                    <Phone className="w-5 h-5 fill-current" />
                  </button>
                  {item.ownerId && currentUser && (item.ownerId === currentUser._id || item.ownerId === currentUser.userId) ? (
                    <button
                      onClick={() => handleRemoveEquipment(item._id || item.id)}
                      className="flex-1 rounded-xl font-black text-sm uppercase tracking-wider transition-all shadow-md bg-red-600 hover:bg-red-700 text-white flex items-center justify-center gap-2"
                    >
                      <Trash2 className="w-4 h-4" /> Remove Listing
                    </button>
                  ) : (
                    <button
                      disabled={item.status === "Maintenance"}
                      onClick={() => handleRent(item)}
                      className={`flex-1 rounded-xl font-black text-sm uppercase tracking-wider transition-all shadow-md ${
                        item.status === "Maintenance"
                          ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                          : item.status.includes("Available Now")
                            ? "bg-indigo-600 hover:bg-indigo-700 text-white"
                            : "bg-gray-900 hover:bg-black text-white"
                      }`}
                    >
                      {item.status.includes("Available Now")
                        ? "Rent Now"
                        : item.status === "Maintenance"
                          ? "Unavailable"
                          : "Pre-Book"}
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-20 text-center flex flex-col items-center">
            <Tractor className="w-16 h-16 text-gray-300 mb-4" />
            <h3 className="text-xl font-bold text-gray-600">
              No machinery found
            </h3>
            <p className="text-gray-400 font-medium">
              Try adjusting your category or search terms.
            </p>
          </div>
        )}
      </div>

      {/* Add Equipment Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
              <h2 className="text-2xl font-black text-gray-900 tracking-tight">
                List Machinery for Rent
              </h2>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-200 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form onSubmit={handleAddEquipment} className="p-6">
              <div className="space-y-5">
                {/* Image Upload */}
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Equipment Photo</label>
                  <label className="border-2 border-dashed border-gray-300 rounded-2xl h-40 flex flex-col items-center justify-center cursor-pointer hover:border-indigo-500 hover:bg-indigo-50/50 transition-colors group relative overflow-hidden">
                    {imagePreview ? (
                      <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                    ) : (
                      <div className="flex flex-col items-center">
                        <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                          <Upload className="w-6 h-6 text-indigo-600" />
                        </div>
                        <span className="text-sm font-medium text-gray-500">Click to upload photo</span>
                      </div>
                    )}
                    <input type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
                  </label>
                </div>

                {/* Name */}
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Equipment Name</label>
                  <input
                    type="text"
                    required
                    value={newEquipment.name}
                    onChange={(e) => setNewEquipment({ ...newEquipment, name: e.target.value })}
                    placeholder="e.g. Mahindra 575 DI Tractor"
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 font-medium text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {/* Category */}
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Category</label>
                    <select
                      value={newEquipment.category}
                      onChange={(e) => setNewEquipment({ ...newEquipment, category: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 font-medium text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all appearance-none"
                    >
                      {categories.filter(c => c !== "All").map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>

                  {/* Price */}
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Rental Price (₹)</label>
                    <div className="flex bg-gray-50 border border-gray-200 rounded-xl focus-within:ring-2 focus-within:ring-indigo-500/50 focus-within:border-indigo-500 transition-all overflow-hidden relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-bold">₹</span>
                      <input
                        type="number"
                        required
                        value={newEquipment.price}
                        onChange={(e) => setNewEquipment({ ...newEquipment, price: e.target.value })}
                        placeholder="0"
                        className="w-full bg-transparent px-8 py-3 font-medium text-gray-900 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Unit */}
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Pricing Unit</label>
                  <div className="flex gap-4">
                    {["per hour", "per day", "per acre"].map(unit => (
                      <label key={unit} className="flex-1">
                        <input
                          type="radio"
                          name="unit"
                          className="peer hidden"
                          checked={newEquipment.unit === unit}
                          onChange={() => setNewEquipment({ ...newEquipment, unit })}
                        />
                        <div className="text-center py-2 px-3 border border-gray-200 rounded-xl text-sm font-medium text-gray-500 cursor-pointer peer-checked:border-indigo-500 peer-checked:bg-indigo-50 peer-checked:text-indigo-700 transition-colors">
                          {unit}
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-gray-100 flex gap-4">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="flex-1 py-3 px-4 rounded-xl font-bold text-gray-600 bg-gray-100 hover:bg-gray-200 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 px-4 rounded-xl font-bold text-white bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-500/30 transition-all"
                >
                  Post for Rent
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
