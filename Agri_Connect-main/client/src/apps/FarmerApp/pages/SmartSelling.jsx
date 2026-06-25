import { useState, useEffect } from "react";
import {
  TrendingUp,
  ArrowRight,
  MapPin,
  Building,
} from "lucide-react";

export default function SmartSelling() {
  const [requirements, setRequirements] = useState([]);
  const [selectedReq, setSelectedReq] = useState(null);
  const [proposedQuantity, setProposedQuantity] = useState("");

  useEffect(() => {
    const fetchReqs = async () => {
      try {
        const res = await fetch(
          `${import.meta.env.VITE_BACK_END}/requirements`,
        );
        if (res.ok) {
          const data = await res.json();
          setRequirements(data);
        }
      } catch (e) {
        console.error("Failed to fetch requirements", e);
      }
    };
    fetchReqs();
  }, []);

  const handleSendProposal = async () => {
    if (!selectedReq) return;
    try {
      const user = JSON.parse(localStorage.getItem("user") || "{}");
      const res = await fetch(
        `${import.meta.env.VITE_BACK_END}/requirements/${selectedReq._id}/responses`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            farmerName: user.name || "Anonymous Farmer",
            farmerPhone: user.phone || "N/A",
            proposedQuantity: Number(proposedQuantity) || selectedReq.quantity,
          }),
        },
      );
      if (res.ok) {
        // Save to localStorage so Farmer can see it in My Appointments
        const proposals = JSON.parse(localStorage.getItem("enterpriseProposals") || "[]");
        const newProposal = {
          id: Date.now(),
          cropName: selectedReq.cropName,
          enterpriseName: selectedReq.enterpriseName,
          quantity: proposedQuantity || selectedReq.quantity,
          status: "Pending Response",
          date: new Date().toLocaleDateString()
        };
        localStorage.setItem("enterpriseProposals", JSON.stringify([newProposal, ...proposals]));

        alert(
          `✅ Smart Contract Proposal Sent!\n\nWe notified ${selectedReq.enterpriseName} that you can fulfill their requirement of ${proposedQuantity || selectedReq.quantity} Kg of ${selectedReq.cropName}. You will receive an SMS when they respond.`,
        );
      } else {
        alert("Failed to send proposal. Please try again.");
      }
    } catch (e) {
      console.error(e);
      alert("Error proposing contact.");
    } finally {
      setSelectedReq(null);
      setProposedQuantity("");
    }
  };

  const getMockDetails = (cropName) => {
    if (!cropName)
      return {
        industryRate: 0,
        marketRate: 0,
        profit: "+0%",
        location: "Unknown",
      };
    const hash = cropName
      .split("")
      .reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const baseRate = 2000 + (hash % 5000);
    const marketRate = baseRate - (hash % 500);
    const profit = (((baseRate - marketRate) / marketRate) * 100).toFixed(1);

    const locations = [
      "Warangal Warehouse A",
      "Guntur Market Yard",
      "Hyderabad Logistics Park",
      "Nizamabad Storage",
      "Khammam Hub",
      "Adilabad Yard",
    ];
    const location = locations[hash % locations.length];

    return {
      industryRate: baseRate,
      marketRate: marketRate,
      profit: `+${profit}%`,
      location,
    };
  };

  return (
    <div className="w-full min-h-screen bg-gray-50/50 pb-20">
      {/* Header section */}
      <div className="pt-16 pb-12 flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-4 tracking-tight">
          Smart <span className="text-agri-green">Crop Selling</span>
        </h1>
        <p className="text-gray-500 font-medium max-w-xl text-lg">
          Sell directly to top industrialists and wholesalers. Book your slot,
          skip the middlemen, and maximize your profits.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Buyer requests container */}
        <div className="w-full">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center border border-green-200">
              <span className="text-green-600 text-lg">🏢</span>
            </div>
            <h2 className="text-xl font-black text-gray-900 tracking-tight flex items-center gap-2">
              Live Buyer Requests
              <span className="bg-red-100 text-red-700 font-bold text-xs px-2 py-1 rounded-full border border-red-200 uppercase tracking-widest animate-pulse ml-2">
                HOT
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {requirements.map((req, i) => {
              const mock = getMockDetails(req.cropName);
              return (
                <div
                  key={i}
                  className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-gray-100 relative group hover:shadow-xl transition-all duration-300"
                >
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-12 h-12 bg-green-50 rounded-2xl flex items-center justify-center border border-green-100">
                      <span className="text-2xl text-green-600">📦</span>
                    </div>
                    <div className="bg-green-50 text-agri-green text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1">
                      <TrendingUp className="w-3 h-3" />
                      {mock.profit} Profit
                    </div>
                  </div>

                  <div className="mb-6">
                    <h3 className="text-2xl font-black text-gray-900">
                      {req.cropName}
                    </h3>
                    <p className="text-gray-500 font-medium text-sm flex items-center gap-1">
                      <Building className="w-4 h-4 text-gray-400" />
                      {req.enterpriseName}
                    </p>
                  </div>

                  <div className="space-y-3 mb-8 text-sm">
                    <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                      <span className="text-gray-500">Industry Rate:</span>
                      <span className="font-black text-agri-green text-base">
                        ₹{mock.industryRate} / quintal
                      </span>
                    </div>
                    <div className="flex justify-between items-center pb-2">
                      <span className="text-gray-500">Market Rate:</span>
                      <span className="font-medium text-gray-500">
                        ₹{mock.marketRate}
                      </span>
                    </div>
                    <div className="flex justify-between items-center pb-2">
                      <span className="text-gray-500">Requirement:</span>
                      <span className="font-bold text-gray-900">
                        {req.quantity ? req.quantity.toLocaleString() : "0"} Kg
                      </span>
                    </div>
                    <div className="flex items-start gap-1.5 pt-2">
                      <MapPin className="w-4 h-4 text-gray-400 flex-shrink-0" />
                      <span className="text-gray-400 font-medium text-xs leading-relaxed">
                        {mock.location}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setSelectedReq(req);
                      setProposedQuantity(req.quantity);
                    }}
                    className="w-full bg-gray-900 text-white font-bold py-3.5 rounded-xl hover:bg-black transition-colors flex items-center justify-center gap-2 shadow-sm"
                  >
                    Book Selling Slot <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
        </div>
      {/* Contract Intent Modal */}
      {selectedReq && (
        <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center backdrop-blur-sm p-4 animate-fade-in">
          <div className="bg-white max-w-lg w-full rounded-3xl overflow-hidden shadow-2xl animate-fade-in-up">
            <div className="bg-indigo-600 p-6 flex justify-between items-center text-white">
              <h3 className="font-bold text-xl flex items-center gap-2">
                <Building className="w-5 h-5" />
                Propose a Contract
              </h3>
              <button
                onClick={() => {
                  setSelectedReq(null);
                  setProposedQuantity("");
                }}
                className="text-white/70 hover:text-white transition"
              >
                &times;
              </button>
            </div>

            <div className="p-6 text-left">
              <p className="text-gray-600 mb-6 leading-relaxed">
                You are about to send a smart contract proposal to{" "}
                <strong className="text-gray-900">
                  {selectedReq.enterpriseName}
                </strong>{" "}
                for supplying{" "}
                <strong className="text-gray-900">
                  {selectedReq.cropName}
                </strong>
                .
              </p>

              <div className="mb-6">
                <label className="block text-gray-700 font-bold mb-2">
                  Quantity you can supply (Kg)
                </label>
                <div className="relative">
                  <input
                    type="number"
                    value={proposedQuantity}
                    onChange={(e) => setProposedQuantity(e.target.value)}
                    className="w-full border border-gray-200 rounded-xl p-3 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20 outline-none transition pr-16"
                    placeholder="Enter quantity"
                  />
                  <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none">
                    <span className="text-gray-500 font-bold text-sm">Kg</span>
                  </div>
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  Demand requested by buyer:{" "}
                  {selectedReq.quantity
                    ? selectedReq.quantity.toLocaleString()
                    : "0"}{" "}
                  Kg
                </p>
              </div>

              <div className="bg-blue-50 border border-blue-100 p-4 rounded-xl mb-6">
                <p className="text-sm text-blue-800 font-medium">
                  <strong>Note: </strong> If the buyer accepts, an automatic
                  A secure account will be created to secure your payment upon
                  delivery.
                </p>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => {
                    setSelectedReq(null);
                    setProposedQuantity("");
                  }}
                  className="flex-1 py-3 rounded-xl font-bold bg-gray-100 text-gray-600 hover:bg-gray-200 transition"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSendProposal}
                  className="flex-1 py-3 rounded-xl font-bold bg-indigo-600 text-white hover:bg-indigo-700 shadow-md transition"
                >
                  Send Proposal 🚀
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
