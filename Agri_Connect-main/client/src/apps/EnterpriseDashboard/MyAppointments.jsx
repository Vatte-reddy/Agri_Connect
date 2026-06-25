import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Clock, Building, UserCircle, Calendar, Tractor, Snowflake, Backpack } from "lucide-react";
import ProfileDropdown from "../../components/ProfileDropdown";
import LanguageSwitcher from "../../components/LanguageSwitcher";

export default function EnterpriseMyAppointments() {
  const [enterpriseRequests, setEnterpriseRequests] = useState([]);
  const [slotBookings, setSlotBookings] = useState([]);

  useEffect(() => {
    // In a real app, this would fetch the enterprise's specific requests from the DB.
    // Here we'll simulate fetching requests that the enterprise posted.
    const fetchEnterpriseReqs = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_BACK_END}/requirements`);
        if (res.ok) {
          const data = await res.json();
          const user = JSON.parse(localStorage.getItem("user") || "{}");
          const enterpriseName = user.name || "Enterprise Corp";
          
          // Filter to only show requirements posted by this enterprise
          const myReqs = data.filter(req => req.enterpriseName === enterpriseName);
          setEnterpriseRequests(myReqs);
        }
      } catch (e) {
        console.error(e);
      }
    };

    fetchEnterpriseReqs();

    try {
      const storedBookings = JSON.parse(localStorage.getItem("slotBookings") || "[]");
      setSlotBookings(storedBookings);
    } catch (e) {
      console.error(e);
    }
  }, []);

  const handleApprove = async (reqId, responseId) => {
    try {
      const res = await fetch(`${import.meta.env.VITE_BACK_END}/requirements/${reqId}/responses/${responseId}/approve`, {
        method: "PUT",
      });
      if (res.ok) {
        const updatedReq = await res.json();
        setEnterpriseRequests((prev) => 
          prev.map((r) => (r._id === reqId ? updatedReq : r))
        );
      }
    } catch (e) {
      console.error("Failed to approve:", e);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8 flex flex-col items-center font-sans">
      {/* Header aligned with Enterprise Dashboard design */}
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
              <Clock className="w-8 h-8 text-indigo-600" />
              My Appointments & Contracts
            </h1>
            <p className="text-gray-500 mt-2 font-medium">
              Manage farmer responses and pending smart contracts.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <LanguageSwitcher />
          <ProfileDropdown />
        </div>
      </div>

      <div className="w-full max-w-7xl">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-indigo-100 flex items-center justify-center border border-indigo-200">
            <Building className="w-6 h-6 text-indigo-600" />
          </div>
          <h2 className="text-2xl font-black text-gray-900 tracking-tight">
            Procurement Contract Proposals
          </h2>
        </div>

        {enterpriseRequests.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {enterpriseRequests.map((req) => (
              <div key={req._id} className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-black text-gray-900 bg-gray-100 px-3 py-1 rounded-lg inline-block mb-1">
                      {req.cropName}
                    </h3>
                    <p className="text-sm font-bold text-indigo-600 mt-1">
                      Target Volume: {req.quantity} Kg
                    </p>
                  </div>
                  <span className="text-xs bg-indigo-50 text-indigo-700 px-3 py-1.5 rounded-full font-bold border border-indigo-100 flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></span>
                    Active Request
                  </span>
                </div>

                <div className="bg-gray-50 rounded-2xl p-5 mt-auto flex-1 border border-gray-100">
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                    <UserCircle className="w-4 h-4" /> Farmer Responses ({req.responses ? req.responses.length : 0})
                  </h4>
                  
                  {req.responses && req.responses.length > 0 ? (
                    <div className="space-y-3">
                      {req.responses.map((resp, idx) => (
                        <div key={idx} className="bg-white border border-gray-100 rounded-xl p-4 shadow-sm relative group overflow-hidden hover:border-indigo-200 transition-colors">
                          <div className="flex justify-between items-center mb-2">
                            <span className="font-bold text-gray-900">{resp.farmerName}</span>
                            <span className="text-xs font-black text-green-600 bg-green-50 px-2 py-1 rounded border border-green-100">
                              Proposed: {resp.proposedQuantity || req.quantity} Kg
                            </span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-500 font-medium">Contact: {resp.farmerPhone}</span>
                            {resp.status === "APPROVED" ? (
                              <span className="text-xs bg-green-100 text-green-700 font-bold py-1.5 px-3 rounded shadow-sm">
                                Approved
                              </span>
                            ) : (
                              <button 
                                onClick={() => handleApprove(req._id, resp._id)}
                                className="text-xs bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-1.5 px-3 rounded shadow-sm transition-colors"
                              >
                                Approve Contract
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center py-6 text-center">
                      <Clock className="w-8 h-8 text-gray-300 mb-2" />
                      <p className="text-sm font-medium text-gray-500">Waiting for responses...</p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-12 border border-gray-100 shadow-sm flex flex-col items-center justify-center text-center">
            <Tractor className="w-16 h-16 text-gray-200 mb-4" />
            <h3 className="text-xl font-black text-gray-900 mb-2">No active procurement requests</h3>
            <p className="text-gray-500 font-medium mb-6">
              You haven't broadcasted any crop requirements to farmers yet.
            </p>
            <Link to="/enterprise" className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-xl transition shadow-md">
              Broadcast Requirement
            </Link>
          </div>
        )}

        {/* --- COLD STORAGE BOOKINGS SECTION --- */}
        <div className="mt-16 flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-cyan-100 flex items-center justify-center border border-cyan-200">
            <Snowflake className="w-6 h-6 text-cyan-600" />
          </div>
          <h2 className="text-2xl font-black text-gray-900 tracking-tight">
            Cold Storage Bookings
          </h2>
        </div>

        {slotBookings.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {slotBookings.map((booking) => (
              <div key={booking.id} className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm flex flex-col hover:border-cyan-300 transition-colors">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-black text-gray-900 bg-gray-100 px-3 py-1 rounded-lg inline-block mb-1">
                      {booking.storageName}
                    </h3>
                    <p className="text-sm font-bold text-cyan-600 mt-1 flex items-center gap-1.5">
                      <Calendar className="w-4 h-4" />
                      Drop-off: {booking.date || "Pending"}
                    </p>
                  </div>
                  <span className="text-xs bg-cyan-50 text-cyan-700 px-3 py-1.5 rounded-full font-bold border border-cyan-100 flex items-center gap-1 whitespace-nowrap">
                    {booking.status}
                  </span>
                </div>

                <div className="bg-gray-50 rounded-2xl p-5 mt-auto flex-1 border border-gray-100">
                  <div className="flex justify-between items-center text-sm font-bold text-gray-700">
                    <span>Selected Crop:</span>
                    <span className="text-gray-900">{booking.crop}</span>
                  </div>
                  <div className="border-t border-gray-200 my-2"></div>
                  <div className="flex justify-between items-center text-sm font-bold text-gray-700">
                    <span>Deposit Quantity:</span>
                    <span className="text-green-600 flex items-center gap-1 font-black">
                      <Backpack className="w-4 h-4" /> {booking.bags} Bags
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-12 border border-gray-100 shadow-sm flex flex-col items-center justify-center text-center">
            <Snowflake className="w-16 h-16 text-gray-200 mb-4" />
            <h3 className="text-xl font-black text-gray-900 mb-2">No active storage bookings</h3>
            <p className="text-gray-500 font-medium mb-6">
              Farmers haven't booked any slots in your cold storages yet.
            </p>
          </div>
        )}

      </div>
    </div>
  );
}
