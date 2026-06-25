import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const KYC = () => {
  const [step, setStep] = useState(1);
  const [aadhar, setAadhar] = useState("");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSendOtp = () => {
    if (aadhar.length !== 12) {
      alert("Please enter a valid 12-digit Aadhar number.");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep(2);
    }, 1500);
  };

  const handleVerify = () => {
    setLoading(true);
    setTimeout(() => {
      alert(
        "Aadhar securely linked via UIDAI mock API! Account limits increased.",
      );
      // Optional: update user object in local storage to show 'is_verified: true'
      const userStr = localStorage.getItem("user");
      if (userStr) {
        const user = JSON.parse(userStr);
        user.is_verified = true;
        user.reputation_score = Math.min(
          100,
          (user.reputation_score || 50) + 20,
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

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 p-8 text-white relative overflow-hidden">
            <div className="absolute -right-8 -top-8 text-8xl opacity-10 font-black">
              🏛️
            </div>
            <h2 className="text-2xl font-black mb-1 relative z-10">
              Government eKYC
            </h2>
            <p className="text-blue-100 font-medium relative z-10">
              Secure Aadhar Identity Verification
            </p>
          </div>

          <div className="p-8">
            <div className="flex gap-2 mb-8">
              <div
                className={`h-2 flex-1 rounded-full ${step >= 1 ? "bg-blue-600" : "bg-gray-200"}`}
              ></div>
              <div
                className={`h-2 flex-1 rounded-full ${step >= 2 ? "bg-blue-600" : "bg-gray-200"}`}
              ></div>
              <div
                className={`h-2 flex-1 rounded-full ${step >= 3 ? "bg-blue-600" : "bg-gray-200"}`}
              ></div>
            </div>

            {step === 1 && (
              <div className="animate-fade-in">
                <div className="mb-6 flex justify-center text-6xl">📄</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2 text-center">
                  Enter Aadhar Number
                </h3>
                <p className="text-gray-500 text-center text-sm mb-6">
                  We use UIDAI API to securely verify your identity for
                  Smart Contracts.
                </p>

                <input
                  type="text"
                  maxLength="12"
                  value={aadhar}
                  onChange={(e) => setAadhar(e.target.value.replace(/\D/g, ""))}
                  placeholder="xxxx xxxx xxxx"
                  className="w-full border-2 border-gray-200 rounded-xl p-4 text-center text-2xl font-mono tracking-widest focus:border-blue-500 focus:outline-none transition mb-6"
                />

                <button
                  onClick={handleSendOtp}
                  disabled={loading || aadhar.length < 12}
                  className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl hover:bg-blue-700 transition shadow-lg flex justify-center items-center gap-2 disabled:bg-blue-300"
                >
                  {loading ? (
                    <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white"></div>
                  ) : (
                    "Request OTP"
                  )}
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="animate-slide-left">
                <div className="mb-6 flex justify-center text-6xl">📱</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2 text-center">
                  Verify OTP
                </h3>
                <p className="text-gray-500 text-center text-sm mb-6">
                  Enter the 6-digit code sent to your Aadhar-linked mobile
                  number.
                </p>

                <input
                  type="text"
                  maxLength="6"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                  placeholder="000000"
                  className="w-full border-2 border-gray-200 rounded-xl p-4 text-center text-4xl font-mono tracking-widest focus:border-blue-500 focus:outline-none transition mb-6"
                />

                <button
                  onClick={handleVerify}
                  disabled={loading || otp.length < 6}
                  className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl hover:bg-blue-700 transition shadow-lg flex justify-center items-center gap-2 disabled:bg-blue-300"
                >
                  {loading ? (
                    <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white"></div>
                  ) : (
                    "Verify Identity"
                  )}
                </button>

                <button className="w-full mt-4 text-sm font-bold text-blue-600 hover:text-blue-800 transition text-center">
                  Resend OTP
                </button>
              </div>
            )}
          </div>

          <div className="bg-gray-50 p-4 border-t border-gray-100 flex items-center justify-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-widest">
            <span>🔒</span> 256-Bit SSL Secured
          </div>
        </div>
      </div>
    </div>
  );
};

export default KYC;
