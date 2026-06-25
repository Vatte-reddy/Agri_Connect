import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import ProfileDropdown from "../../components/ProfileDropdown";
import LanguageSwitcher from "../../components/LanguageSwitcher";

const ConsumerApp = () => {
  const [filter, setFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const navigate = useNavigate();

  const [crops, setCrops] = useState([]);

  useEffect(() => {
    const fetchCrops = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_BACK_END}/crops/list`);
        if (res.ok) {
          const data = await res.json();
          const formattedCrops = data.map((c) => ({
            id: c._id,
            name: c.name,
            price: c.price_per_kg,
            type: c.type || "Grains", // Fallback if type is missing
            farmer: c.farmer_id?.name || "Verified Farmer",
            distance: Math.floor(Math.random() * 20 + 1) + "km",
            emoji: c.image_url ? null : "🌱", // Just a default emoji
            image: c.image_url,
          }));
          setCrops(formattedCrops);
        }
      } catch (error) {
        console.error("Error fetching crops:", error);
      }
    };
    fetchCrops();
  }, []);

  const addToCart = (crop) => {
    setCart([...cart, crop]);
    alert(`Added ${crop.name} to cart!`);
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const filteredCrops = crops.filter((crop) => {
    const matchesCategory =
      filter === "All" ||
      crop.type === filter ||
      (filter === "Organic" &&
        (crop.name || "").toLowerCase().includes("organic"));
    const matchesSearch = (crop.name || "")
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="bg-gray-50 min-h-screen relative">
      <nav className="bg-gradient-to-r from-agri-dark to-agri-green px-6 py-4 flex justify-between items-center shadow-lg sticky top-0 z-40">
        <Link
          to="/"
          className="text-xl font-bold text-white flex items-center gap-2 hover:opacity-90 transition"
        >
          <span className="text-2xl bg-white/20 p-1.5 rounded-lg shadow-inner">
            🛒
          </span>{" "}
          Farm Fresh
        </Link>
        <div className="flex gap-4 items-center">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search crops..."
            className="border-transparent border px-4 py-2 rounded-full focus:outline-none focus:ring-2 focus:ring-white/50 bg-black/40 text-white placeholder-gray-300 text-sm w-48 sm:w-64 backdrop-blur-sm shadow-inner transition"
          />
          <button
            onClick={() => setIsCartOpen(true)}
            className="bg-white text-agri-green px-5 py-2 rounded-full shadow-md hover:bg-gray-100 transition relative font-bold"
          >
            Cart
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center bounce">
                {cart.length}
              </span>
            )}
          </button>

          <LanguageSwitcher />
          <ProfileDropdown />
        </div>
      </nav>

      <main className="max-w-7xl mx-auto p-6">
        <div className="flex gap-3 mb-8 overflow-x-auto pb-2 scrollbar-hide">
          {["All", "Vegetables", "Fruits", "Grains", "Organic"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-5 py-2 rounded-full border-2 whitespace-nowrap font-medium transition ${filter === f ? "bg-agri-green text-white border-agri-green shadow-md" : "bg-white text-gray-600 border-gray-100 hover:border-gray-300"}`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredCrops.length > 0 ? (
            filteredCrops.map((crop) => (
              <div
                key={crop.id}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group -translate-y-0 hover:-translate-y-2 border border-gray-100"
              >
                <div className="h-48 bg-gray-100 relative overflow-hidden flex items-center justify-center text-6xl">
                  {crop.image ? (
                    <img
                      src={crop.image}
                      alt={crop.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                  ) : (
                    <span className="group-hover:scale-110 transition duration-500">
                      {crop.emoji ||
                        (crop.img &&
                          (crop.img === "rice"
                            ? "🌾"
                            : crop.img === "tomato"
                              ? "🍅"
                              : crop.img === "mango"
                                ? "🥭"
                                : crop.img === "spinach"
                                  ? "🥬"
                                  : "🌱"))}
                    </span>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4 text-white opacity-0 group-hover:opacity-100 transition duration-300 pointer-events-none">
                    <span className="bg-agri-accent text-xs font-bold px-2 py-1 rounded text-black shadow-lg">
                      Fresh Harvest
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-lg text-gray-900 leading-tight">
                      {crop.name}
                    </h3>
                    <span className="bg-agri-light text-agri-green text-xs px-2 py-1 rounded-full font-bold ml-2 shrink-0">
                      Verified
                    </span>
                  </div>
                  <p className="text-gray-500 text-sm mb-4 flex items-center gap-1">
                    📍 {crop.distance} ({crop.farmer})
                  </p>
                  <div className="flex justify-between items-center mt-auto pt-4 border-t border-gray-50">
                    <div className="text-2xl font-black text-gray-900">
                      ₹{crop.price}
                      <span className="text-sm font-normal text-gray-500">
                        /kg
                      </span>
                    </div>
                    <button
                      onClick={() => addToCart(crop)}
                      className="bg-agri-green text-white font-bold px-6 py-2 rounded-lg hover:bg-agri-dark transition shadow-md flex items-center gap-2 transform hover:-translate-y-1"
                    >
                      <span>Buy</span>
                      <span className="text-xl">🛒</span>
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full py-16 text-center text-gray-400 font-sans">
              <span className="text-6xl mb-4 block">🔍</span>
              <p className="font-bold text-xl text-gray-500">
                No crops found matching your search.
              </p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setFilter("All");
                }}
                className="mt-4 text-agri-green font-bold text-lg hover:underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </main>

      {/* CART MODAL */}
      {isCartOpen && (
        <div className="fixed inset-0 bg-black/60 z-50 flex justify-end backdrop-blur-sm animate-fade-in">
          <div className="bg-white w-full max-w-md h-full shadow-2xl flex flex-col animate-slide-left">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900">Your Cart</h2>
              <button
                onClick={() => setIsCartOpen(false)}
                className="text-gray-400 hover:text-red-500 text-2xl transition"
              >
                &times;
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {cart.length === 0 ? (
                <div className="text-center text-gray-500 mt-20">
                  <span className="text-6xl block mb-4">🛒</span>
                  <p>Your cart is empty.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map((item, i) => (
                    <div
                      key={i}
                      className="flex justify-between items-center p-4 bg-gray-50 rounded-xl border border-gray-100"
                    >
                      <div>
                        <p className="font-bold text-gray-800">{item.name}</p>
                        <p className="text-sm text-gray-500">
                          1 x ₹{item.price}/kg
                        </p>
                      </div>
                      <span className="font-bold text-lg">₹{item.price}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="border-t border-gray-200 p-6 bg-gray-50">
              <div className="flex justify-between items-center mb-6">
                <span className="text-gray-600 font-bold">Total Amount</span>
                <span className="text-3xl font-black text-agri-green">
                  ₹{total}
                </span>
              </div>
              <button
                disabled={cart.length === 0}
                onClick={() => {
                  localStorage.setItem("checkout_amount", total);
                  setIsCartOpen(false);
                  navigate("/payment");
                }}
                className={
                  "w-full py-4 rounded-xl text-white font-bold text-lg transition shadow-lg " +
                  (cart.length > 0
                    ? "bg-agri-green hover:bg-agri-dark"
                    : "bg-gray-300 cursor-not-allowed")
                }
              >
                Pay Securely & Checkout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ConsumerApp;
