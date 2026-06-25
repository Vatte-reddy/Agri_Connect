import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Payment = () => {
  const [amount, setAmount] = useState(0);
  const [status, setStatus] = useState("idle"); // idle, processing, success
  const [paymentMethod, setPaymentMethod] = useState("upi");
  const navigate = useNavigate();

  useEffect(() => {
    const total = localStorage.getItem("checkout_amount");
    if (total) {
      setAmount(parseFloat(total));
    } else {
      navigate("/consumer");
    }
  }, [navigate]);

  const handlePayment = () => {
    setStatus("processing");

    // Simulate network request & hold
    setTimeout(() => {
      setStatus("success");
      // Clear cart/amount
      localStorage.removeItem("checkout_amount");
    }, 2500);
  };

  if (status === "success") {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center font-sans p-6">
        <div className="bg-white max-w-md w-full rounded-3xl shadow-xl p-8 text-center animate-slide-up border border-green-100">
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-5xl border-4 border-white shadow-lg relative">
            ✅
            <div className="absolute inset-0 rounded-full border-4 border-green-400 animate-ping opacity-20"></div>
          </div>

          <h2 className="text-3xl font-black text-gray-900 mb-2">
            Payment Sucessfull
          </h2>
          <p className="text-gray-500 mb-6 font-medium">
            ₹{amount} has been securely locked in the Smart Contract.
          </p>

          <div className="bg-gray-50 rounded-xl p-4 mb-8 text-left border border-gray-100">
            <div className="flex justify-between mb-2">
              <span className="text-gray-500 text-sm">Transaction ID</span>
              <span className="font-mono text-sm font-bold text-gray-700">
                ESC-{Math.random().toString(36).substr(2, 9).toUpperCase()}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500 text-sm">Logistics</span>
              <span className="font-mono text-sm font-bold text-blue-600">
                Drone Dispatched 🚁
              </span>
            </div>
          </div>

          <button
            onClick={() => navigate("/consumer")}
            className="w-full bg-agri-green text-white font-bold py-4 rounded-xl hover:bg-agri-dark transition shadow-lg transform hover:-translate-y-1"
          >
            ← Return to Marketplace
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans p-6 relative overflow-hidden">
      {/* Background Shapes */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-agri-green/5 rounded-bl-full -z-10"></div>

      <div className="max-w-xl w-full mx-auto mt-10 z-10">
        <button
          onClick={() => navigate("/consumer")}
          className="text-gray-500 font-bold hover:text-gray-900 transition flex items-center gap-2 mb-6"
        >
          ← Back to Cart
        </button>

        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
          {/* Header */}
          <div className="bg-gray-900 p-8 text-white relative">
            <h2 className="text-2xl font-black mb-1">Secure Checkout</h2>
            <p className="text-gray-400 font-medium">
              AgriConnect Secure Payment
            </p>

            <div className="mt-8 flex justify-between items-end">
              <span className="text-gray-400 font-medium">Total Amount</span>
              <span className="text-5xl font-black tracking-tighter">
                ₹{amount}
              </span>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="p-8">
            <h3 className="font-bold text-gray-800 mb-4 tracking-wide uppercase text-sm">
              Select Method
            </h3>

            <div className="space-y-3 mb-8">
              {/* UPI */}
              <div
                onClick={() => setPaymentMethod("upi")}
                className={`p-4 rounded-xl border-2 cursor-pointer transition flex items-center justify-between ${paymentMethod === "upi" ? "border-agri-green bg-green-50 shadow-sm" : "border-gray-100 hover:border-gray-300"}`}
              >
                <div className="flex items-center gap-4">
                  <span className="text-3xl">📱</span>
                  <div>
                    <p className="font-bold text-gray-900">UPI / QR Code</p>
                    <p className="text-sm text-gray-500">
                      Google Pay, PhonePe, Paytm
                    </p>
                  </div>
                </div>
                <div
                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${paymentMethod === "upi" ? "border-agri-green" : "border-gray-300"}`}
                >
                  {paymentMethod === "upi" && (
                    <div className="w-3 h-3 bg-agri-green rounded-full"></div>
                  )}
                </div>
              </div>

              {/* Card */}
              <div
                onClick={() => setPaymentMethod("card")}
                className={`p-4 rounded-xl border-2 cursor-pointer transition flex items-center justify-between ${paymentMethod === "card" ? "border-agri-green bg-green-50 shadow-sm" : "border-gray-100 hover:border-gray-300"}`}
              >
                <div className="flex items-center gap-4">
                  <span className="text-3xl">💳</span>
                  <div>
                    <p className="font-bold text-gray-900">
                      Credit / Debit Card
                    </p>
                    <p className="text-sm text-gray-500">
                      Visa, Mastercard, RuPay
                    </p>
                  </div>
                </div>
                <div
                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${paymentMethod === "card" ? "border-agri-green" : "border-gray-300"}`}
                >
                  {paymentMethod === "card" && (
                    <div className="w-3 h-3 bg-agri-green rounded-full"></div>
                  )}
                </div>
              </div>

              {/* MeeSeva Agent */}
              <div
                onClick={() => setPaymentMethod("meeseva")}
                className={`p-4 rounded-xl border-2 cursor-pointer transition flex items-center justify-between ${paymentMethod === "meeseva" ? "border-agri-green bg-green-50 shadow-sm" : "border-gray-100 hover:border-gray-300"}`}
              >
                <div className="flex items-center gap-4">
                  <span className="text-3xl">🏛️</span>
                  <div>
                    <p className="font-bold text-gray-900">MeeSeva Cash</p>
                    <p className="text-sm text-gray-500">
                      Hand cash to local village agent
                    </p>
                  </div>
                </div>
                <div
                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${paymentMethod === "meeseva" ? "border-agri-green" : "border-gray-300"}`}
                >
                  {paymentMethod === "meeseva" && (
                    <div className="w-3 h-3 bg-agri-green rounded-full"></div>
                  )}
                </div>
              </div>
            </div>

            <button
              onClick={handlePayment}
              disabled={status === "processing"}
              className="w-full bg-agri-green text-white font-bold py-5 rounded-xl text-xl hover:bg-agri-dark transition shadow-lg flex justify-center items-center gap-3 relative"
            >
              {status === "processing" ? (
                <>
                  <div className="animate-spin rounded-full h-6 w-6 border-t-2 border-b-2 border-white"></div>
                  Processing Payment...
                </>
              ) : (
                <>🔒 Pay securely ₹{amount}</>
              )}
            </button>

            <p className="text-center text-xs text-gray-400 mt-4 font-medium flex items-center justify-center gap-1">
              <span>🛡️</span> Zero Middlemen. 100% Secure Smart Contracts.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;
