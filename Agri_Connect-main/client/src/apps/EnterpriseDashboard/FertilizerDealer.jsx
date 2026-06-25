import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Package, Plus, MapPin, Tag, Box } from "lucide-react";
import ProfileDropdown from "../../components/ProfileDropdown";
import LanguageSwitcher from "../../components/LanguageSwitcher";

export default function EnterpriseFertilizerDealer() {
  const [fertilizers, setFertilizers] = useState([]);
  const [newFertilizer, setNewFertilizer] = useState({
    name: "",
    price: "",
    stock: "",
    npkRatio: "",
  });

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem("enterpriseFertilizers") || "[]");
      setFertilizers(stored);
    } catch (e) {
      console.error(e);
    }
  }, []);

  const handlePostFertilizer = (e) => {
    e.preventDefault();
    if (!newFertilizer.name || !newFertilizer.price || !newFertilizer.stock) return;

    try {
      const user = JSON.parse(localStorage.getItem("user") || "{}");
      const enterpriseName = user.name || "Enterprise Corp";

      const newEntry = {
        ...newFertilizer,
        id: "ent-fert-" + Date.now(),
        enterpriseName,
        price: Number(newFertilizer.price),
        stock: Number(newFertilizer.stock),
      };

      const updated = [newEntry, ...fertilizers];
      setFertilizers(updated);
      localStorage.setItem("enterpriseFertilizers", JSON.stringify(updated));

      setNewFertilizer({ name: "", price: "", stock: "", npkRatio: "" });
      alert("Fertilizer successfully published to the Farmer App!");
    } catch (e) {
      console.error(e);
      alert("Error posting fertilizer.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8 flex flex-col items-center font-sans">
      <div className="w-full max-w-7xl mb-10 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div className="flex items-center gap-4">
          <Link
            to="/enterprise"
            className="p-3 bg-white hover:bg-gray-50 rounded-2xl transition-colors text-gray-500 shadow-sm border border-gray-100"
          >
            <ArrowLeft className="w-6 h-6" />
          </Link>
          <div>
            <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight flex items-center gap-3">
              <Package className="w-8 h-8 text-yellow-600" />
              Manage Fertilizers
            </h1>
            <p className="text-gray-500 mt-2 font-medium">
              Post and manage your fertilizer inventory for farmers.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <LanguageSwitcher />
          <ProfileDropdown />
        </div>
      </div>

      <div className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 border border-gray-100 bg-white rounded-3xl p-6 shadow-sm flex flex-col h-min">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-yellow-100 flex items-center justify-center border border-yellow-200">
              <Plus className="w-6 h-6 text-yellow-600" />
            </div>
            <h2 className="text-xl font-black text-gray-900 tracking-tight">Post Inventory</h2>
          </div>

          <form onSubmit={handlePostFertilizer} className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Fertilizer Name</label>
              <input
                type="text"
                required
                placeholder="e.g. Urea (45kg)"
                value={newFertilizer.name}
                onChange={(e) => setNewFertilizer({ ...newFertilizer, name: e.target.value })}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 transition-colors font-medium text-gray-800"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">NPK Ratio</label>
              <input
                type="text"
                placeholder="e.g. 46-0-0"
                value={newFertilizer.npkRatio}
                onChange={(e) => setNewFertilizer({ ...newFertilizer, npkRatio: e.target.value })}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 transition-colors font-medium text-gray-800"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Price per bag (₹)</label>
                <input
                  type="number"
                  required
                  placeholder="266"
                  value={newFertilizer.price}
                  onChange={(e) => setNewFertilizer({ ...newFertilizer, price: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 transition-colors font-medium text-gray-800"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Stock Amount</label>
                <input
                  type="number"
                  required
                  placeholder="100"
                  value={newFertilizer.stock}
                  onChange={(e) => setNewFertilizer({ ...newFertilizer, stock: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 transition-colors font-medium text-gray-800"
                />
              </div>
            </div>
            <button
              type="submit"
              className="w-full bg-yellow-600 hover:bg-yellow-700 text-white font-bold px-6 py-3.5 rounded-xl transition-colors shadow-sm flex items-center justify-center gap-2 mt-4"
            >
              <Package className="w-5 h-5" /> Post to Farmers
            </button>
          </form>
        </div>

        <div className="lg:col-span-2">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-yellow-100 flex items-center justify-center border border-yellow-200">
              <Box className="w-6 h-6 text-yellow-600" />
            </div>
            <h2 className="text-2xl font-black text-gray-900 tracking-tight">Your Active Inventory</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {fertilizers.length > 0 ? (
              fertilizers.map((item) => (
                <div key={item.id} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm flex flex-col hover:border-yellow-300 transition-colors">
                  <div className="flex justify-between items-start mb-3">
                    <span className="font-black text-gray-900 text-lg">{item.name}</span>
                    <span className="bg-yellow-100 text-yellow-800 text-xs font-bold px-2 py-1 rounded">
                      {item.stock} in stock
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-sm font-bold text-gray-600 mt-auto">
                    <span className="flex items-center gap-1"><Tag className="w-4 h-4"/> ₹{item.price} / bag</span>
                    <span>{item.npkRatio || "N/A"}</span>
                  </div>
                </div>
              ))
            ) : (
              <div className="md:col-span-2 bg-white rounded-3xl p-12 border border-gray-100 shadow-sm flex flex-col items-center justify-center text-center">
                <Box className="w-16 h-16 text-gray-200 mb-4" />
                <h3 className="text-xl font-black text-gray-900 mb-2">No inventory posted</h3>
                <p className="text-gray-500 font-medium">Use the form to add fertilizer bags to your center.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
