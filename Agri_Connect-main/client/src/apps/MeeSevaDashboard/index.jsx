import React from "react";
import ProfileDropdown from "../../components/ProfileDropdown";
import LanguageSwitcher from "../../components/LanguageSwitcher";

const MeeSevaDashboard = () => {
  return (
    <div className="h-screen flex flex-col bg-gray-100 font-sans">
      <header className="bg-agri-dark text-white p-4 shadow-md flex justify-between items-center z-10">
        <div className="flex items-center gap-3">
          <span className="text-2xl">🏛️</span>
          <h1 className="text-xl font-bold tracking-wide">
            MeeSeva / Agent Portal
          </h1>
        </div>
        <div className="flex gap-4 items-center">
          <span className="text-sm bg-agri-green px-4 py-1.5 rounded-full border border-green-500 font-bold shadow-inner hidden sm:inline">
            Agent: Rakesh V
          </span>
          <span className="text-sm bg-blue-600 px-4 py-1.5 rounded-full font-bold shadow-inner font-mono">
            Balance: ₹12,450.00
          </span>
          <LanguageSwitcher />
          <ProfileDropdown />
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel: Farmer Assistance */}
        <div className="w-1/2 flex flex-col border-r-2 border-gray-200 bg-white">
          <div className="p-5 bg-gradient-to-r from-orange-50 to-white border-b border-orange-100 flex justify-between items-center">
            <h2 className="text-lg font-bold text-orange-800 flex items-center gap-2">
              <span className="text-2xl">👨‍🌾</span> Farmer Assist Mode
            </h2>
            <button
              onClick={() => alert("Starting Aadhar Scanner...")}
              className="text-sm text-orange-600 hover:text-orange-800 border-b border-orange-600 border-dashed font-bold transition hover:scale-105"
            >
              Scan Aadhar
            </button>
          </div>

          <div className="flex-1 p-6 overflow-y-auto w-full max-w-lg mx-auto">
            <div className="mb-8">
              <label className="block text-sm font-bold text-gray-700 mb-2">
                Enter Farmer Phone Number
              </label>
              <input
                type="tel"
                className="w-full rounded-xl shadow-sm focus:border-agri-green focus:ring-agri-green block text-xl border-2 border-gray-200 p-4 transition"
                defaultValue="9876543210"
              />
              <button
                onClick={() =>
                  alert("Fetching Farmer Profile from Database...")
                }
                className="mt-4 w-full bg-agri-green text-white py-3 rounded-xl shadow-md hover:bg-agri-dark font-bold text-lg transition hover:-translate-y-1"
              >
                Fetch Profile
              </button>
            </div>

            <div className="border-2 border-green-100 rounded-2xl p-6 bg-green-50/30">
              <h3 className="font-bold text-gray-900 mb-4 text-lg">
                New Offline Crop Listing
              </h3>

              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-bold text-gray-600 mb-2">
                    Crop Type
                  </label>
                  <select className="w-full rounded-xl p-3 focus:ring-agri-green focus:border-agri-green border-2 border-gray-200 bg-white">
                    <option>Sona Masoori Rice</option>
                    <option>Wheat</option>
                    <option>Tomatoes</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-gray-600 mb-2">
                      Quantity (Kg)
                    </label>
                    <input
                      type="number"
                      className="w-full rounded-xl p-3 border-2 border-gray-200 bg-white"
                      defaultValue="500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-600 mb-2">
                      Price/Kg (₹)
                    </label>
                    <input
                      type="number"
                      className="w-full rounded-xl p-3 border-2 border-gray-200 bg-white"
                      defaultValue="45"
                    />
                  </div>
                </div>

                <button
                  onClick={() => alert("Opening Device Camera...")}
                  className="w-full flex items-center justify-center gap-2 border-2 border-dashed border-gray-300 p-4 rounded-xl bg-white text-gray-600 font-bold hover:text-agri-green hover:border-agri-green transition hover:bg-gray-50"
                >
                  <span className="text-xl">📷</span> Capture Crop Photo
                </button>

                <button
                  onClick={() =>
                    alert(
                      "Successfully published to AgriConnect marketplace on behalf of Farmer!",
                    )
                  }
                  className="w-full bg-agri-dark text-white py-4 mt-4 rounded-xl shadow-lg font-bold text-lg hover:bg-agri-green transition hover:-translate-y-1"
                >
                  Publish to Network via Agent
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel: Consumer Orders & Payments */}
        <div className="w-1/2 flex flex-col bg-gray-50">
          <div className="p-5 bg-gradient-to-r from-blue-50 to-gray-50 border-b border-blue-100 flex justify-between items-center">
            <h2 className="text-lg font-bold text-blue-800 flex items-center gap-2">
              <span className="text-2xl">🛒</span> Offline Consumer Orders
            </h2>
            <button
              onClick={() => alert("Starting QR Scanner...")}
              className="text-sm bg-blue-600 text-white px-4 py-2 font-bold rounded-lg shadow hover:bg-blue-700 transition hover:scale-105"
            >
              Scan QR
            </button>
          </div>

          <div className="flex-1 p-6 overflow-y-auto w-full max-w-lg mx-auto">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden mb-6 hover:shadow-md transition">
              <div className="p-4 border-b border-gray-100 bg-gray-50/80 flex justify-between items-center">
                <span className="font-bold text-gray-700 font-mono">
                  ORD-88392
                </span>
                <span className="bg-yellow-100 text-yellow-800 text-xs px-3 py-1 rounded-full font-bold border border-yellow-200 animate-pulse">
                  Awaiting Payment
                </span>
              </div>

              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <div>
                    <h4 className="font-bold text-gray-900 text-lg">
                      Tomatoes (A-Grade)
                    </h4>
                    <p className="text-sm text-gray-500 font-medium">
                      Seller: Rakesh Farm (4.8⭐)
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="font-black text-2xl text-gray-900">
                      ₹450.00
                    </div>
                    <p className="text-sm text-gray-500 font-medium">
                      10 Kg x ₹45
                    </p>
                  </div>
                </div>

                <hr className="my-6 border-gray-100" />

                <div className="flex gap-4">
                  <button
                    onClick={() =>
                      alert("Cash collected! Amount locked securely in Agent Account.")
                    }
                    className="flex-1 bg-green-50 text-green-800 py-4 rounded-xl font-bold border-2 border-green-200 hover:bg-green-100 transition shadow-sm flex items-center justify-center gap-2 text-lg hover:-translate-y-1"
                  >
                    <span className="text-xl">💵</span> Collect Cash
                  </button>
                  <button
                    onClick={() =>
                      alert(
                        "UPI intent link sent to Consumer mobile number via SMS.",
                      )
                    }
                    className="flex-1 bg-blue-50 text-blue-800 py-4 rounded-xl font-bold border-2 border-blue-200 hover:bg-blue-100 transition shadow-sm flex items-center justify-center gap-2 text-lg hover:-translate-y-1"
                  >
                    <span className="text-xl">📱</span> Send UPI Link
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-gray-900 text-white rounded-2xl p-8 flex flex-col justify-center items-center text-center shadow-lg relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10 text-6xl">
                🔒
              </div>
              <div className="bg-gray-800 p-4 rounded-full mb-4 shadow-inner text-3xl z-10">
                🔒
              </div>
              <h3 className="font-bold text-xl mb-2 z-10">
                Agent Guarantee Active
              </h3>
              <p className="text-gray-400 text-sm z-10 leading-relaxed max-w-sm">
                Funds collected as cash will be held securely in the platform
                transit until the consumer confirms delivery via their SMS OTP.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MeeSevaDashboard;
