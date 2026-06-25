import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Clock, Tractor, Building, CheckCircle2, Calendar, Snowflake, Backpack, Trash2 } from "lucide-react";

export default function MyAppointments() {
  const [rentalRequests, setRentalRequests] = useState([]);
  const [enterpriseProposals, setEnterpriseProposals] = useState([]);
  const [slotBookings, setSlotBookings] = useState([]);
  const [myListings, setMyListings] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);

  const fetchMyListings = async (userId) => {
    try {
      const res = await fetch(`${import.meta.env.VITE_BACK_END}/equipments`);
      if (res.ok) {
        const globalEquipments = await res.json();
        const mine = globalEquipments.filter(eq => eq.ownerId === userId);
        setMyListings(mine);
      }
    } catch (e) {
      console.error("Failed to fetch equipments", e);
    }
  };

  const handleRemoveListing = async (id) => {
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      const res = await fetch(`${import.meta.env.VITE_BACK_END}/equipments/${id}`, {
        method: "DELETE",
        headers: { "Authorization": `Bearer ${token}` }
      });
      if (res.ok) {
        setMyListings(myListings.filter(eq => eq._id !== id && eq.id !== id));
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    try {
      const savedRentals = JSON.parse(localStorage.getItem("rentalRequests") || "[]");
      setRentalRequests(savedRentals);

      const savedProposals = JSON.parse(localStorage.getItem("enterpriseProposals") || "[]");
      setEnterpriseProposals(savedProposals);

      const savedBookings = JSON.parse(localStorage.getItem("slotBookings") || "[]");
      setSlotBookings(savedBookings);

      const user = JSON.parse(localStorage.getItem("user") || "{}");
      setCurrentUser(user);
      const userId = user._id || user.userId;
      if (userId) {
        fetchMyListings(userId);
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  const handleUpdateStatus = (id, newStatus) => {
    const updated = rentalRequests.map((req) =>
      req.id === id ? { ...req, status: newStatus } : req
    );
    setRentalRequests(updated);
    localStorage.setItem("rentalRequests", JSON.stringify(updated));
  };

  const handleRemoveRental = (id) => {
    const updated = rentalRequests.filter((req) => req.id !== id);
    setRentalRequests(updated);
    localStorage.setItem("rentalRequests", JSON.stringify(updated));
  };

  // Cancel an enterprise proposal
  const handleUpdateProposalStatus = (id, newStatus) => {
    const updated = enterpriseProposals.map((req) =>
      req.id === id ? { ...req, status: newStatus } : req
    );
    setEnterpriseProposals(updated);
    localStorage.setItem("enterpriseProposals", JSON.stringify(updated));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-8 text-gray-900 font-sans min-h-[calc(100vh-100px)]">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 border-b border-gray-100 pb-6">
        <div className="flex items-center gap-4">
          <Link
            to="/farmer/dashboard"
            className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500"
          >
            <ArrowLeft className="w-6 h-6" />
          </Link>
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white shadow-xl shadow-blue-500/20">
            <Clock className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight flex items-center gap-2">
              My Appointments
            </h1>
            <p className="text-gray-500 font-medium text-sm mt-1">
              Track your pending rental bookings and enterprise selling responses.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* My Listed Machinery */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 rounded-lg bg-orange-100 flex items-center justify-center border border-orange-200">
              <Tractor className="w-5 h-5 text-orange-600" />
            </div>
            <h2 className="text-xl font-black text-gray-900 tracking-tight">
              My Listed Machinery
            </h2>
          </div>

          {myListings.length > 0 ? (
            <div className="space-y-4">
              {myListings.map((eq) => (
                <div key={eq._id || eq.id} className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all flex flex-col gap-3 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-orange-50 to-orange-100 rounded-bl-full -z-10 group-hover:scale-110 transition-transform"></div>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-black text-lg text-gray-900 leading-tight">{eq.name}</h3>
                      <p className="text-sm font-medium text-gray-500 mt-1">Category: <span className="text-gray-900 font-bold">{eq.category}</span></p>
                    </div>
                    <div className="flex flex-col items-end gap-2 shrink-0 z-10 relative">
                      <span className="text-xs font-bold px-3 py-1.5 rounded-full border shadow-sm bg-orange-50 text-orange-700 border-orange-200">
                        {eq.status}
                      </span>
                      <button
                        onClick={() => handleRemoveListing(eq._id || eq.id)}
                        className="text-xs text-gray-400 hover:text-red-500 mt-1 font-bold flex items-center gap-1 transition-colors"
                      >
                        <Trash2 className="w-3 h-3" /> Remove
                      </button>
                    </div>
                  </div>
                  
                  <div className="h-px w-full bg-gray-100 my-1"></div>

                  <div className="flex justify-between items-center text-sm">
                    <div className="font-black text-orange-600 text-lg">
                      ₹{eq.price} <span className="text-xs text-gray-500 font-bold uppercase tracking-wider">{eq.unit}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm flex flex-col items-center justify-center text-center h-64 hover:border-orange-200 hover:shadow-lg transition-all">
              <Tractor className="w-12 h-12 text-gray-200 mb-3" />
              <p className="text-gray-500 font-medium mb-1">
                You haven't listed any equipment yet.
              </p>
              <Link to="/farmer/ai/equipment-rental" className="text-sm text-orange-600 font-bold hover:underline mt-4">
                List Machinery
              </Link>
            </div>
          )}
        </div>

        {/* Rental Appointments */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 rounded-lg bg-indigo-100 flex items-center justify-center border border-indigo-200">
              <Tractor className="w-5 h-5 text-indigo-600" />
            </div>
            <h2 className="text-xl font-black text-gray-900 tracking-tight">
              Equipment Rentals
            </h2>
          </div>

          {rentalRequests.length > 0 ? (
            <div className="space-y-4">
              {rentalRequests.map((req) => (
                <div key={req.id} className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all flex flex-col gap-3 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-bl-full -z-10 group-hover:scale-110 transition-transform"></div>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-black text-lg text-gray-900 leading-tight">{req.equipmentName}</h3>
                      <p className="text-sm font-medium text-gray-500 mt-1">Requested from: <span className="text-gray-900 font-bold">{req.ownerName}</span></p>
                    </div>
                    {req.status === "Pending Approval" ? (
                      <div className="flex flex-col gap-2 shrink-0 z-10 relative items-end">
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleUpdateStatus(req.id, "Confirmed")}
                            className="bg-green-50 text-green-700 hover:bg-green-100 text-xs font-bold px-3 py-1.5 rounded-full border border-green-200 shadow-sm transition-colors"
                          >
                            Confirm
                          </button>
                          <button
                            onClick={() => handleUpdateStatus(req.id, "Cancelled")}
                            className="bg-red-50 text-red-700 hover:bg-red-100 text-xs font-bold px-3 py-1.5 rounded-full border border-red-200 shadow-sm transition-colors"
                          >
                            Cancel
                          </button>
                        </div>
                        <button
                          onClick={() => handleRemoveRental(req.id)}
                          className="text-xs text-gray-400 hover:text-red-500 mt-1 font-bold flex items-center gap-1 transition-colors"
                        >
                          <Trash2 className="w-3 h-3" /> Remove
                        </button>
                      </div>
                    ) : (
                      <div className="flex flex-col items-end gap-2 shrink-0 z-10 relative">
                        <span className={`text-xs font-bold px-3 py-1.5 rounded-full border shadow-sm ${
                          req.status === "Confirmed" ? "bg-green-50 text-green-700 border-green-200" :
                          req.status === "Cancelled" ? "bg-red-50 text-red-700 border-red-200" :
                          "bg-yellow-50 text-yellow-700 border-yellow-100"
                        }`}>
                          {req.status}
                        </span>
                        <button
                          onClick={() => handleRemoveRental(req.id)}
                          className="text-xs text-gray-400 hover:text-red-500 mt-1 font-bold flex items-center gap-1 transition-colors"
                        >
                          <Trash2 className="w-3 h-3" /> Remove
                        </button>
                      </div>
                    )}
                  </div>
                  
                  <div className="h-px w-full bg-gray-100 my-1"></div>

                  <div className="flex justify-between items-center text-sm">
                    <div className="flex items-center gap-1.5 text-gray-500 font-bold">
                      <Calendar className="w-4 h-4 text-indigo-400" />
                      {req.date}
                    </div>
                    <div className="font-black text-indigo-600 text-lg">
                      ₹{req.price} <span className="text-xs text-gray-500 font-bold uppercase tracking-wider">{req.unit}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm flex flex-col items-center justify-center text-center h-64 hover:border-indigo-200 hover:shadow-lg transition-all">
              <Tractor className="w-12 h-12 text-gray-200 mb-3" />
              <p className="text-gray-500 font-medium mb-1">
                You haven't rented or listed any equipment yet.
              </p>
              <Link to="/farmer/ai/equipment-rental" className="text-sm text-indigo-600 font-bold hover:underline mt-4">
                Browse Machinery
              </Link>
            </div>
          )}
        </div>

        {/* Enterprise Requests */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center border border-green-200">
              <Building className="w-5 h-5 text-green-600" />
            </div>
            <h2 className="text-xl font-black text-gray-900 tracking-tight">
              Enterprise Requests
            </h2>
          </div>

          {enterpriseProposals.length > 0 ? (
            <div className="space-y-4">
              {enterpriseProposals.map((req) => (
                <div key={req.id} className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all flex flex-col gap-3 relative overflow-hidden group">
                  <div className="absolute top-0 left-0 w-16 h-16 bg-gradient-to-br from-green-50 to-green-100 rounded-br-full -z-10 group-hover:scale-110 transition-transform"></div>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-black text-lg text-gray-900 leading-tight">{req.cropName}</h3>
                      <p className="text-sm font-medium text-gray-500 mt-1">Requested by: <span className="text-gray-900 font-bold">{req.enterpriseName}</span></p>
                    </div>
                    {req.status === "Pending Response" ? (
                      <div className="flex gap-2 shrink-0 z-10 relative">
                        <button
                          onClick={() => handleUpdateProposalStatus(req.id, "Withdrawn")}
                          className="bg-red-50 text-red-700 hover:bg-red-100 text-xs font-bold px-3 py-1.5 rounded-full border border-red-200 shadow-sm transition-colors"
                        >
                          Withdraw
                        </button>
                      </div>
                    ) : (
                      <span className={`text-xs font-bold px-3 py-1.5 rounded-full border shadow-sm shrink-0 z-10 relative ${
                        req.status === "Confirmed" ? "bg-green-50 text-green-700 border-green-200" :
                        req.status === "Withdrawn" ? "bg-red-50 text-red-700 border-red-200" :
                        "bg-yellow-50 text-yellow-700 border-yellow-100"
                      }`}>
                        {req.status}
                      </span>
                    )}
                  </div>
                  
                  <div className="h-px w-full bg-gray-100 my-1"></div>

                  <div className="flex justify-between items-center text-sm">
                    <div className="flex items-center gap-1.5 text-gray-500 font-bold">
                      <Calendar className="w-4 h-4 text-green-400" />
                      {req.date}
                    </div>
                    <div className="font-black text-green-600 text-lg">
                      {req.quantity} <span className="text-xs text-gray-500 font-bold uppercase tracking-wider">Kg proposed</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm flex flex-col items-center justify-center text-center h-64 hover:border-green-200 hover:shadow-lg transition-all">
              <CheckCircle2 className="w-12 h-12 text-gray-200 mb-3" />
              <p className="text-gray-500 font-medium mb-1">
                No pending enterprise proposals.
              </p>
              <Link to="/farmer/smart-selling" className="text-sm text-green-600 font-bold hover:underline mt-4">
                View Live Buyer Requests
              </Link>
            </div>
          )}
        </div>

        {/* Cold Storage Bookings */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 rounded-lg bg-cyan-100 flex items-center justify-center border border-cyan-200">
              <Snowflake className="w-5 h-5 text-cyan-600" />
            </div>
            <h2 className="text-xl font-black text-gray-900 tracking-tight">
              Storage Bookings
            </h2>
          </div>

          {slotBookings.length > 0 ? (
            <div className="space-y-4">
              {slotBookings.map((booking) => (
                <div key={booking.id} className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all flex flex-col gap-3 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-cyan-50 to-cyan-100 rounded-bl-full -z-10 group-hover:scale-110 transition-transform"></div>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-black text-lg text-gray-900 leading-tight">{booking.storageName}</h3>
                      <p className="text-sm font-medium text-gray-500 mt-1">Crop: <span className="text-gray-900 font-bold">{booking.crop}</span></p>
                    </div>
                    <span className="text-xs font-bold px-3 py-1.5 rounded-full border shadow-sm shrink-0 z-10 relative bg-cyan-50 text-cyan-700 border-cyan-200">
                      {booking.status}
                    </span>
                  </div>
                  
                  <div className="h-px w-full bg-gray-100 my-1"></div>

                  <div className="flex justify-between items-center text-sm">
                    <div className="flex items-center gap-1.5 text-gray-500 font-bold">
                      <Calendar className="w-4 h-4 text-cyan-400" />
                      {booking.date}
                    </div>
                    <div className="flex items-center gap-1 font-black text-cyan-600">
                      <Backpack className="w-4 h-4" />
                      {booking.bags} <span className="text-xs text-gray-500 font-bold uppercase tracking-wider">Bags</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm flex flex-col items-center justify-center text-center h-64 hover:border-cyan-200 hover:shadow-lg transition-all">
              <Snowflake className="w-12 h-12 text-gray-200 mb-3" />
              <p className="text-gray-500 font-medium mb-1">
                You haven't booked any cold storage slots yet.
              </p>
              <Link to="/farmer/cold-storages" className="text-sm text-cyan-600 font-bold hover:underline mt-4">
                View Cold Storages
              </Link>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
