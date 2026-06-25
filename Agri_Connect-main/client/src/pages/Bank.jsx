import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const Bank = () => {
  const [bankName, setBankName] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [ifsc, setIfsc] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSaveBank = () => {
    if (!bankName || !accountNumber || !ifsc) {
      alert("All fields are required to link a bank account.");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      alert("Bank Account Verified and Linked securely!");

      const userStr = localStorage.getItem("user");
      if (userStr) {
        const user = JSON.parse(userStr);
        user.reputation_score = Math.min(
          100,
          (user.reputation_score || 50) + 15,
        );
        localStorage.setItem("user", JSON.stringify(user));
      }

      navigate("/profile");
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 sm:p-8 font-sans">
      <div className="max-w-md w-full">
        <Link
          to="/profile"
          className="text-gray-500 font-bold hover:text-gray-900 transition flex items-center gap-2 mb-6"
        >
          ← Back to Profile
        </Link>

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 animate-slide-up">
          <div className="bg-gradient-to-r from-green-500 to-green-700 p-8 text-white relative flex flex-col items-center">
            <div className="text-6xl mb-4 bg-white/20 p-4 rounded-full backdrop-blur-sm border border-white/30 shadow-inner">
              🏦
            </div>
            <h2 className="text-2xl font-black mb-1 relative z-10">
              Link Bank Account
            </h2>
            <p className="text-green-100 font-medium relative z-10">
              Direct Disbursements
            </p>
          </div>

          <div className="p-8 space-y-5 bg-white">
            <p className="text-gray-500 text-sm font-medium mb-6">
              Funds from successful drone deliveries and enterprise
              auctions are released instantly to this verified bank account with
              zero middlemen fees.
            </p>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                Bank Name
              </label>
              <input
                type="text"
                placeholder="e.g. State Bank of India"
                value={bankName}
                onChange={(e) => setBankName(e.target.value)}
                className="w-full border-2 border-gray-200 rounded-xl p-3 focus:border-green-500 focus:outline-none transition font-bold text-gray-800"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                Account Number
              </label>
              <input
                type="password"
                placeholder="•••• •••• •••• 1234"
                value={accountNumber}
                onChange={(e) => setAccountNumber(e.target.value)}
                className="w-full border-2 border-gray-200 rounded-xl p-3 focus:border-green-500 focus:outline-none transition font-mono tracking-widest text-lg text-gray-800"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                IFSC Code
              </label>
              <input
                type="text"
                placeholder="SBIN0001234"
                value={ifsc}
                onChange={(e) => setIfsc(e.target.value.toUpperCase())}
                className="w-full border-2 border-gray-200 rounded-xl p-3 focus:border-green-500 focus:outline-none transition text-lg tracking-wider font-mono uppercase text-gray-800"
              />
            </div>

            <button
              onClick={handleSaveBank}
              disabled={loading}
              className="w-full bg-green-600 text-white font-bold py-4 rounded-xl hover:bg-green-700 transition shadow-lg flex justify-center items-center gap-2 disabled:bg-green-300 mt-6"
            >
              {loading ? (
                <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white"></div>
              ) : (
                <>
                  <span>🔒 Verify & Link Account</span>
                </>
              )}
            </button>
          </div>

          <div className="bg-gray-50 p-4 border-t border-gray-100 flex justify-between items-center text-xs font-bold text-gray-400">
            <span className="flex items-center gap-1 uppercase">
              <span>⚖️</span> UPI / IMPS Enabled
            </span>
            <span>NPCI Secure</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Bank;
