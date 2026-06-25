import React, { useState } from "react";
import { Link } from "react-router-dom";

const Orders = () => {
  const [activeTab, setActiveTab] = useState("active");

  const activeOrders = [
    {
      id: "ESC-X8F9Q",
      crop: "Premium Sona Masoori Rice",
      amount: "450",
      status: "Dispatched",
      logistics: "AntiGravity Drone V-82",
      eta: "12 mins",
      progress: 45,
    },
  ];

  const pastOrders = [
    {
      id: "ESC-A1B2C",
      crop: "Organic Tomatoes",
      amount: "120",
      status: "Delivered",
      date: "Oct 24, 2026",
    },
    {
      id: "ESC-Z9Y8X",
      crop: "Fresh Mangoes",
      amount: "360",
      status: "Delivered",
      date: "Oct 12, 2026",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans p-4 sm:p-8">
      <div className="max-w-4xl mx-auto w-full">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight flex items-center gap-3">
              <span className="text-4xl">📦</span> My Orders
            </h1>
            <p className="text-gray-500 font-medium mt-1">
              Track your active deliveries and past purchases.
            </p>
          </div>
          <Link
            to="/profile"
            className="px-4 py-2 bg-white border border-gray-200 text-gray-600 font-bold rounded-lg hover:bg-gray-100 transition shadow-sm"
          >
            ← Back to Profile
          </Link>
        </div>

        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="flex border-b border-gray-100 font-bold text-gray-500">
            <button
              onClick={() => setActiveTab("active")}
              className={`flex-1 py-4 text-center transition ${activeTab === "active" ? "text-agri-green border-b-4 border-agri-green bg-green-50/50" : "hover:bg-gray-50"}`}
            >
              Active Deliveries ({activeOrders.length})
            </button>
            <button
              onClick={() => setActiveTab("past")}
              className={`flex-1 py-4 text-center transition ${activeTab === "past" ? "text-agri-green border-b-4 border-agri-green bg-green-50/50" : "hover:bg-gray-50"}`}
            >
              Past Purchases ({pastOrders.length})
            </button>
          </div>

          <div className="p-6 sm:p-8">
            {activeTab === "active" ? (
              <div className="space-y-6">
                {activeOrders.length === 0 ? (
                  <div className="text-center py-12 text-gray-400">
                    <span className="text-6xl mb-4 block">📭</span>
                    <p className="font-bold text-lg">
                      No active orders right now.
                    </p>
                    <Link
                      to="/consumer"
                      className="text-agri-green hover:underline mt-2 inline-block"
                    >
                      Go to Marketplace
                    </Link>
                  </div>
                ) : (
                  activeOrders.map((order) => (
                    <div
                      key={order.id}
                      className="border-2 border-green-100 rounded-2xl p-6 relative overflow-hidden bg-green-50/30 group hover:shadow-md transition"
                    >
                      <div className="absolute top-0 right-0 bg-blue-500 text-white text-xs font-bold px-4 py-1.5 rounded-bl-xl shadow-sm">
                        LIVE TRACKING
                      </div>

                      <div className="flex flex-col sm:flex-row justify-between items-start mb-6 gap-4">
                        <div>
                          <p className="text-xs font-bold text-gray-400 tracking-wider mb-1">
                            TRANSACTION {order.id}
                          </p>
                          <h3 className="text-xl font-black text-gray-900">
                            {order.crop}
                          </h3>
                          <p className="text-agri-green font-bold text-lg mt-1">
                            ₹{order.amount}{" "}
                            <span className="text-sm text-gray-500 font-medium">
                              secured in contract
                            </span>
                          </p>
                        </div>

                        <div className="bg-white px-4 py-2 rounded-xl border border-blue-100 shadow-sm flex items-center gap-3">
                          <span className="text-2xl animate-bounce">🚁</span>
                          <div>
                            <p className="text-xs font-bold text-gray-400">
                              LOGISTICS
                            </p>
                            <p className="font-bold text-blue-700">
                              {order.logistics}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="bg-white rounded-xl p-4 shadow-inner border border-gray-100 mb-2">
                        <div className="flex justify-between text-xs font-bold text-gray-500 mb-2 px-1">
                          <span>Farm</span>
                          <span className="text-blue-600">
                            En Route (ETA: {order.eta})
                          </span>
                          <span>Your Door</span>
                        </div>
                        <div className="w-full bg-gray-100 rounded-full h-4 relative overflow-hidden">
                          <div
                            className="bg-blue-500 h-4 rounded-full absolute top-0 left-0 transition-all duration-1000 bg-[length:1rem_1rem] bg-[linear-gradient(45deg,rgba(255,255,255,.15)_25%,transparent_25%,transparent_50%,rgba(255,255,255,.15)_50%,rgba(255,255,255,.15)_75%,transparent_75%,transparent)] animate-[progress_1s_linear_infinite]"
                            style={{ width: `${order.progress}%` }}
                          ></div>
                          <div
                            className="absolute top-1/2 -translate-y-1/2 bg-white rounded-full p-0.5 shadow-md border border-gray-200 transition-all duration-1000 z-10"
                            style={{ left: `calc(${order.progress}% - 12px)` }}
                          >
                            <span className="block w-4 h-4 text-xs font-bold text-center leading-4 text-blue-500 bg-blue-50 rounded-full">
                              ✓
                            </span>
                          </div>
                        </div>
                      </div>

                      <button className="w-full mt-4 py-3 bg-white border-2 border-agri-green text-agri-green font-bold rounded-xl hover:bg-agri-green hover:text-white transition group">
                        Confirm Delivery & Release Funds →
                      </button>
                    </div>
                  ))
                )}
              </div>
            ) : (
              <div className="space-y-4">
                {pastOrders.map((order) => (
                  <div
                    key={order.id}
                    className="border border-gray-100 bg-gray-50 rounded-2xl p-6 flex flex-col sm:flex-row justify-between items-center gap-4 hover:shadow-sm transition"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-xl opacity-50">
                        {order.crop.includes("Rice")
                          ? "🌾"
                          : order.crop.includes("Tomato")
                            ? "🍅"
                            : order.crop.includes("Mango")
                              ? "🥭"
                              : "📦"}
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900">
                          {order.crop}
                        </h4>
                        <p className="text-sm font-bold text-gray-500 font-mono text-xs">
                          {order.id} • {order.date}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-6 w-full sm:w-auto justify-between sm:justify-end">
                      <div className="text-lg font-black text-gray-900">
                        ₹{order.amount}
                      </div>
                      <span className="bg-gray-200 text-gray-600 px-3 py-1 text-xs font-bold rounded-full">
                        {order.status} ✓
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes progress {
          from { background-position: 1rem 0; }
          to { background-position: 0 0; }
        }
      `,
        }}
      />
    </div>
  );
};

export default Orders;
