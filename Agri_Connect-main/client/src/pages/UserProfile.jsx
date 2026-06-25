import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import LanguageSwitcher from "../components/LanguageSwitcher";

const UserProfile = () => {
  const [user, setUser] = useState(null);
  const [myCrops, setMyCrops] = useState([]);
  const [showCropModal, setShowCropModal] = useState(false);
  const [newCrop, setNewCrop] = useState({ name: "", quantity: "", price: "" });
  const [isPosting, setIsPosting] = useState(false);
  const navigate = useNavigate();

  const fetchMyCrops = async (userId) => {
    try {
      const res = await fetch(
        `${import.meta.env.VITE_BACK_END}/crops/farmer/${userId}`,
      );
      if (res.ok) {
        const data = await res.json();
        setMyCrops(data);
      }
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      const parsed = JSON.parse(storedUser);
      setUser(parsed);
      if (parsed.role === "FARMER") {
        fetchMyCrops(parsed._id);
      }
    } else {
      navigate("/login");
    }
  }, [navigate]);

  const handlePostCrop = async () => {
    if (!newCrop.name || !newCrop.quantity || !newCrop.price)
      return alert("Please fill all fields");
    setIsPosting(true);
    try {
      const res = await fetch(`${import.meta.env.VITE_BACK_END}/crops/add`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: newCrop.name,
          quantity_kg: Number(newCrop.quantity),
          price_per_kg: Number(newCrop.price),
          farmer_id: user._id,
        }),
      });
      if (res.ok) {
        alert("Crop securely posted to market!");
        setShowCropModal(false);
        setNewCrop({ name: "", quantity: "", price: "" });
        fetchMyCrops(user._id);
      } else {
        alert("Failed to post crop");
      }
    } catch (e) {
      console.error(e);
      alert("Error posting crop");
    } finally {
      setIsPosting(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center font-sans">
        <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-agri-green"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 font-sans p-4 sm:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-black text-gray-900 tracking-tight flex items-center gap-3">
            <span className="text-4xl">👤</span> User Profile
          </h1>
          <div className="flex items-center gap-4">
            <LanguageSwitcher />
            <Link
              to="/"
              className="px-4 py-2 bg-white border border-gray-200 text-gray-600 font-bold rounded-lg hover:bg-gray-100 transition shadow-sm"
            >
              ← Back to Dashboards
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Main User Info Card */}
          <div className="md:col-span-2 bg-white p-8 rounded-3xl shadow-sm border border-gray-100 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-agri-green/10 rounded-bl-full -z-10"></div>

            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 relative z-10">
              <div className="w-24 h-24 bg-gray-100 rounded-full border-4 border-white shadow-lg overflow-hidden flex items-center justify-center text-4xl">
                {user.role === "FARMER"
                  ? "👨‍🌾"
                  : user.role === "CONSUMER"
                    ? "🛒"
                    : user.role === "MEESEVA_AGENT"
                      ? "🏛️"
                      : user.role === "ENTERPRISE"
                        ? "📈"
                        : "👤"}
              </div>
              <div className="flex-1 text-center sm:text-left">
                <h2 className="text-2xl font-bold text-gray-900 mb-1">
                  AgriConnect Member
                </h2>
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 mb-4">
                  <span className="px-3 py-1 bg-agri-green/10 text-agri-green font-bold text-sm rounded-full tracking-wider border border-agri-green/20">
                    {user.role === "ENTERPRISE" ? "Enterprise Role" : user.role}
                  </span>
                  {user.is_verified && (
                    <span className="px-3 py-1 bg-blue-50 text-blue-600 font-bold text-sm rounded-full tracking-wider border border-blue-100 flex items-center gap-1">
                      <span>✓</span> Verified User
                    </span>
                  )}
                </div>

                <div className="space-y-2 mt-6">
                  <div className="flex flex-col sm:flex-row justify-between pb-3 border-b border-gray-100">
                    <span className="text-gray-500 font-medium">
                      Registered Phone Number
                    </span>
                    <span className="font-bold text-gray-900 font-mono tracking-wider">
                      {user.phone}
                    </span>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between pt-3">
                    <span className="text-gray-500 font-medium">
                      Account ID
                    </span>
                    <span className="font-mono text-xs bg-gray-100 px-2 py-1 rounded text-gray-600">
                      {user._id}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Trust & Verification Panel */}
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center justify-center text-center">
            <h3 className="text-gray-500 font-bold mb-4 uppercase tracking-widest text-sm">
              System Trust Score
            </h3>

            <div className="relative w-32 h-32 mb-4">
              <svg
                className="w-full h-full transform -rotate-90"
                viewBox="0 0 100 100"
              >
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="#f3f4f6"
                  strokeWidth="10"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="#22c55e"
                  strokeWidth="10"
                  strokeDasharray={`${(user.reputation_score / 100) * 283} 283`}
                  strokeLinecap="round"
                  className="top-circle drop-shadow-lg"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center flex-col">
                <span className="text-3xl font-black text-gray-900">
                  {user.reputation_score}
                </span>
              </div>
            </div>

            <p className="text-sm font-medium text-gray-500">
              {user.reputation_score > 80
                ? "Top Tier Standing ✓"
                : "Standard Standing"}
            </p>
          </div>

          {/* Actions & Settings */}
          <div className="md:col-span-3 bg-white p-8 rounded-3xl shadow-sm border border-gray-100 mt-2">
            <h3 className="text-xl font-bold text-gray-900 mb-6 border-b border-gray-100 pb-4">
              Account Settings & Actions
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <button
                onClick={() => navigate("/orders")}
                className="p-4 bg-blue-50 border border-blue-100 rounded-xl text-left hover:bg-blue-100 transition group"
              >
                <h4 className="font-bold text-blue-800 flex items-center gap-2">
                  <span>📦</span> My Orders
                </h4>
                <p className="text-sm text-blue-600 mt-1">
                  Track history & live ETA.
                </p>
              </button>

              <button
                onClick={() => navigate("/kyc")}
                className="p-4 border-2 border-dashed border-gray-200 rounded-xl text-left hover:border-blue-400 hover:bg-blue-50 transition group"
              >
                <h4 className="font-bold text-gray-800 flex items-center gap-2 group-hover:text-blue-600">
                  <span>📄</span> Link Aadhar/KYC
                </h4>
                <p className="text-sm text-gray-500 mt-1">
                  Enhance your trust score for Secure Payments.
                </p>
              </button>

              <button
                onClick={() => navigate("/bank")}
                className="p-4 border-2 border-dashed border-gray-200 rounded-xl text-left hover:border-green-400 hover:bg-green-50 transition group"
              >
                <h4 className="font-bold text-gray-800 flex items-center gap-2 group-hover:text-green-600">
                  <span>🏦</span> Add Bank Details
                </h4>
                <p className="text-sm text-gray-500 mt-1">
                  For direct disbursements.
                </p>
              </button>

              <button
                onClick={handleLogout}
                className="p-4 bg-red-50 border border-red-100 rounded-xl text-left hover:bg-red-100 transition group"
              >
                <h4 className="font-bold text-red-700 flex items-center gap-2">
                  <span>🚪</span> Secure Logout
                </h4>
                <p className="text-sm text-red-500 mt-1">
                  End your current session safely.
                </p>
              </button>
            </div>
          </div>

          {user.role === "FARMER" && (
            <div className="md:col-span-3 bg-white p-8 rounded-3xl shadow-sm border border-gray-100 mt-2">
              <div className="flex justify-between items-center mb-6 border-b border-gray-100 pb-4">
                <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  <span>🌾</span> My Posted Crops
                </h3>
                <button
                  onClick={() => setShowCropModal(true)}
                  className="bg-agri-green text-white px-5 py-2.5 rounded-xl font-bold hover:bg-agri-dark transition shadow-md hover:-translate-y-0.5"
                >
                  + Record New Crop
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[600px]">
                  <thead>
                    <tr className="bg-gray-50 text-gray-500 text-sm border-b-2 border-gray-100">
                      <th className="p-4 font-bold uppercase tracking-wider">
                        Crop Name
                      </th>
                      <th className="p-4 font-bold uppercase tracking-wider">
                        Quantity
                      </th>
                      <th className="p-4 font-bold uppercase tracking-wider">
                        Price/Kg
                      </th>
                      <th className="p-4 font-bold uppercase tracking-wider">
                        Status
                      </th>
                      <th className="p-4 font-bold uppercase tracking-wider">
                        Date Posted
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {myCrops.length === 0 ? (
                      <tr>
                        <td
                          colSpan="5"
                          className="p-8 text-center text-gray-500 font-medium"
                        >
                          No crops posted yet. Click 'Record New Crop' to list
                          inventory.
                        </td>
                      </tr>
                    ) : (
                      myCrops.map((crop) => (
                        <tr
                          key={crop._id}
                          className="hover:bg-gray-50 transition group"
                        >
                          <td className="p-4 font-bold text-gray-900 text-lg">
                            {crop.name}
                          </td>
                          <td className="p-4 font-mono font-bold text-gray-700">
                            {crop.quantity_kg.toLocaleString()} kg
                          </td>
                          <td className="p-4 font-black text-agri-green">
                            ₹{crop.price_per_kg}
                          </td>
                          <td className="p-4">
                            <span className="px-3 py-1 bg-blue-100 text-blue-800 text-[10px] uppercase font-bold tracking-widest rounded-md border border-blue-200">
                              {crop.status}
                            </span>
                          </td>
                          <td className="p-4 text-sm text-gray-500 font-medium">
                            {new Date(crop.createdAt).toLocaleDateString()}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>

      {showCropModal && (
        <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in">
          <div className="bg-white max-w-md w-full rounded-3xl p-8 shadow-2xl animate-fade-in-up">
            <h3 className="text-2xl font-black text-gray-900 mb-6 flex items-center gap-2">
              <span>🌱</span> Add Crop to Inventory
            </h3>
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">
                  Crop Name
                </label>
                <input
                  type="text"
                  value={newCrop.name}
                  onChange={(e) =>
                    setNewCrop({ ...newCrop, name: e.target.value })
                  }
                  className="w-full p-3.5 rounded-xl border-2 border-gray-200 focus:border-agri-green outline-none font-medium"
                  placeholder="e.g. Tomatoes"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">
                  Total Quantity (Kg)
                </label>
                <input
                  type="number"
                  value={newCrop.quantity}
                  onChange={(e) =>
                    setNewCrop({ ...newCrop, quantity: e.target.value })
                  }
                  className="w-full p-3.5 rounded-xl border-2 border-gray-200 focus:border-agri-green outline-none font-medium"
                  placeholder="e.g. 500"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">
                  Price per Kg (₹)
                </label>
                <input
                  type="number"
                  value={newCrop.price}
                  onChange={(e) =>
                    setNewCrop({ ...newCrop, price: e.target.value })
                  }
                  className="w-full p-3.5 rounded-xl border-2 border-gray-200 focus:border-agri-green outline-none font-medium"
                  placeholder="e.g. 40"
                />
              </div>
              <div className="flex gap-4 mt-8 pt-2">
                <button
                  onClick={() => setShowCropModal(false)}
                  className="flex-1 py-3.5 bg-gray-100 text-gray-600 font-bold rounded-xl hover:bg-gray-200 transition"
                >
                  Cancel
                </button>
                <button
                  disabled={isPosting}
                  onClick={handlePostCrop}
                  className={`flex-1 py-3.5 text-white font-bold rounded-xl shadow-lg transition flex items-center justify-center gap-2 ${isPosting ? "bg-gray-400" : "bg-agri-green hover:bg-agri-dark hover:-translate-y-0.5"}`}
                >
                  {isPosting ? "Posting..." : "Post Crop 🚜"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserProfile;
