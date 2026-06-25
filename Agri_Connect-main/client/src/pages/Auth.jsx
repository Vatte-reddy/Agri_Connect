import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import LanguageSwitcher from "../components/LanguageSwitcher";
import API from "../api";
import { Eye, EyeOff, Lock, Phone, User, Briefcase, KeyRound, ArrowLeft, CheckCircle } from "lucide-react";

export default function Auth({ isRegister }) {
  const navigate = useNavigate();

  // ── Shared fields ──────────────────────────────────────────────────────────
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // ── Register-only fields ───────────────────────────────────────────────────
  const [name, setName] = useState("");
  const [role, setRole] = useState("FARMER");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showConfirm, setShowConfirm] = useState(false);

  // ── Forgot Password state ──────────────────────────────────────────────────
  const [view, setView] = useState("main"); // "main" | "forgot" | "success"
  const [forgotPhone, setForgotPhone] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [showNew, setShowNew] = useState(false);
  const [confirmNew, setConfirmNew] = useState("");
  const [showConfirmNew, setShowConfirmNew] = useState(false);

  // ── Register ───────────────────────────────────────────────────────────────
  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    if (password !== confirmPassword)
      return setError("Passwords do not match");
    if (password.length < 6)
      return setError("Password must be at least 6 characters");
    setLoading(true);
    try {
      const res = await axios.post(`${API}/auth/register`, {
        phone,
        name,
        role,
        password,
      });
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      redirectByRole(res.data.user.role);
    } catch (err) {
      setError(
        err.response?.data?.msg ||
          "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // ── Login ──────────────────────────────────────────────────────────────────
  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await axios.post(`${API}/auth/login`, { phone, password });
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      redirectByRole(res.data.user.role);
    } catch (err) {
      setError(err.response?.data?.msg || "Login failed. Check your phone and password.");
    } finally {
      setLoading(false);
    }
  };

  // ── Forgot Password ────────────────────────────────────────────────────────
  const handleForgotPassword = async (e) => {
    e.preventDefault();
    setError("");
    if (newPassword !== confirmNew)
      return setError("Passwords do not match");
    if (newPassword.length < 6)
      return setError("Password must be at least 6 characters");
    setLoading(true);
    try {
      await axios.post(`${API}/auth/forgot-password`, {
        phone: forgotPhone,
        newPassword,
      });
      setView("success");
    } catch (err) {
      setError(err.response?.data?.msg || "Failed to reset password. Check your phone number.");
    } finally {
      setLoading(false);
    }
  };

  const redirectByRole = (role) => {
    if (role === "FARMER") navigate("/farmer");
    else if (role === "CONSUMER") navigate("/consumer");
    else if (role === "MEESEVA_AGENT") navigate("/meeseva");
    else if (role === "ENTERPRISE") navigate("/enterprise");
    else if (role === "LOGISTICS" || role === "ADMIN") navigate("/admin");
    else navigate("/");
  };

  // ── Shared Input style ─────────────────────────────────────────────────────
  const inputCls =
    "appearance-none block w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-agri-green/30 focus:border-agri-green text-base font-medium transition-all bg-gray-50";

  const iconCls =
    "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400";

  // ─────────────────────────────────────────────────────────────────────────
  // FORGOT PASSWORD VIEW
  // ─────────────────────────────────────────────────────────────────────────
  if (view === "forgot") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-green-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans">
        <div className="sm:mx-auto sm:w-full sm:max-w-md z-10">
          <div className="flex justify-center mb-4">
            <LanguageSwitcher />
          </div>
          <h1 className="text-4xl font-extrabold text-agri-green mb-2 text-center italic">
            AgriConnect Hub
          </h1>
          <h2 className="text-center text-2xl font-extrabold text-gray-900">
            Reset Password
          </h2>
          <p className="text-center text-sm text-gray-500 mt-1">
            Enter your registered phone number and a new password
          </p>
        </div>

        <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md z-10">
          <div className="bg-white py-8 px-6 shadow-xl sm:rounded-2xl sm:px-10 border border-gray-100">
            {error && (
              <div className="mb-4 text-sm text-red-600 bg-red-50 p-3 rounded-xl flex items-center gap-2 font-medium">
                ⚠️ {error}
              </div>
            )}

            <form className="space-y-5" onSubmit={handleForgotPassword}>
              {/* Phone */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Registered Phone Number
                </label>
                <div className="relative">
                  <Phone className={iconCls} />
                  <input
                    id="forgot-phone"
                    type="tel"
                    required
                    maxLength="15"
                    value={forgotPhone}
                    onChange={(e) => setForgotPhone(e.target.value)}
                    className={inputCls}
                    placeholder="e.g. 9876543210"
                  />
                </div>
              </div>

              {/* New Password */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  New Password
                </label>
                <div className="relative">
                  <Lock className={iconCls} />
                  <input
                    id="new-password"
                    type={showNew ? "text" : "password"}
                    required
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className={`${inputCls} pr-11`}
                    placeholder="Min. 6 characters"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNew(!showNew)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showNew ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Confirm New Password */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Confirm New Password
                </label>
                <div className="relative">
                  <Lock className={iconCls} />
                  <input
                    id="confirm-new-password"
                    type={showConfirmNew ? "text" : "password"}
                    required
                    value={confirmNew}
                    onChange={(e) => setConfirmNew(e.target.value)}
                    className={`${inputCls} pr-11`}
                    placeholder="Re-enter new password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmNew(!showConfirmNew)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showConfirmNew ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full flex justify-center items-center gap-2 py-3 px-4 border border-transparent rounded-xl shadow-sm text-base font-bold text-white bg-agri-green hover:bg-agri-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-agri-green transition transform hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <span className="animate-spin mr-2">⏳</span>
                ) : (
                  <KeyRound className="w-4 h-4" />
                )}
                {loading ? "Resetting..." : "Reset Password"}
              </button>

              <button
                type="button"
                onClick={() => { setView("main"); setError(""); }}
                className="w-full flex items-center justify-center gap-2 text-sm font-bold text-gray-500 hover:text-gray-900 mt-2"
              >
                <ArrowLeft className="w-4 h-4" /> Back to Login
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  // ─────────────────────────────────────────────────────────────────────────
  // SUCCESS VIEW
  // ─────────────────────────────────────────────────────────────────────────
  if (view === "success") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-green-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans">
        <div className="sm:mx-auto sm:w-full sm:max-w-md z-10">
          <div className="bg-white py-12 px-10 shadow-xl rounded-2xl border border-gray-100 text-center">
            <CheckCircle className="w-16 h-16 text-agri-green mx-auto mb-4" />
            <h2 className="text-2xl font-extrabold text-gray-900 mb-2">Password Reset!</h2>
            <p className="text-gray-500 font-medium mb-8">
              Your password has been updated successfully. You can now login with your new password.
            </p>
            <button
              onClick={() => { setView("main"); setError(""); setForgotPhone(""); setNewPassword(""); setConfirmNew(""); }}
              className="w-full py-3 px-4 bg-agri-green text-white font-bold rounded-xl hover:bg-agri-dark transition transform hover:-translate-y-0.5"
            >
              Go to Login
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ─────────────────────────────────────────────────────────────────────────
  // MAIN VIEW (Register / Login)
  // ─────────────────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-green-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans">
      <div className="sm:mx-auto sm:w-full sm:max-w-md z-10">
        <div className="flex justify-center mb-4">
          <LanguageSwitcher />
        </div>
        <h1 className="text-4xl font-extrabold text-agri-green mb-2 text-center italic">
          AgriConnect Hub
        </h1>
        <h2 className="mt-2 text-center text-2xl font-extrabold text-gray-900">
          {isRegister ? "Create Your Account" : "Welcome Back"}
        </h2>
        <p className="mt-1 text-center text-sm text-gray-500">
          {isRegister ? "Already have an account?" : "New to AgriConnect?"}{" "}
          <a
            href={isRegister ? "/login" : "/register"}
            className="font-bold text-agri-green hover:text-agri-dark underline underline-offset-2"
          >
            {isRegister ? "Login here" : "Register now"}
          </a>
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md z-10">
        <div className="bg-white py-8 px-6 shadow-xl sm:rounded-2xl sm:px-10 border border-gray-100">
          {error && (
            <div className="mb-4 text-sm text-red-600 bg-red-50 p-3 rounded-xl flex items-center gap-2 font-medium">
              ⚠️ {error}
            </div>
          )}

          <form
            className="space-y-5"
            onSubmit={isRegister ? handleRegister : handleLogin}
          >
            {/* Phone */}
            <div>
              <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-1">
                Phone Number
              </label>
              <div className="relative">
                <Phone className={iconCls} />
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  maxLength="15"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className={inputCls}
                  placeholder="e.g. 9876543210"
                />
              </div>
            </div>

            {/* Full Name (Register only) */}
            {isRegister && (
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-1">
                  Full Name
                </label>
                <div className="relative">
                  <User className={iconCls} />
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={inputCls}
                    placeholder="e.g. Pittala Rakesh"
                  />
                </div>
              </div>
            )}

            {/* Role (Register only) */}
            {isRegister && (
              <div>
                <label htmlFor="role" className="block text-sm font-semibold text-gray-700 mb-1">
                  Role (Who are you?)
                </label>
                <div className="relative">
                  <Briefcase className={iconCls} />
                  <select
                    id="role"
                    name="role"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="appearance-none block w-full pl-10 pr-10 py-3 border border-gray-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-agri-green/30 focus:border-agri-green text-base font-medium bg-gray-50 transition-all cursor-pointer"
                  >
                    <option value="FARMER">🌾 Farmer (Seller)</option>
                    <option value="CONSUMER">🛒 Consumer (Buyer)</option>
                    <option value="MEESEVA_AGENT">🏛️ MeeSeva Agent</option>
                    <option value="ENTERPRISE">📈 Enterprise / B2B</option>
                    <option value="LOGISTICS">🚛 Logistics / Driver</option>
                  </select>
                </div>
              </div>
            )}

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-1">
                Password
              </label>
              <div className="relative">
                <Lock className={iconCls} />
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={`${inputCls} pr-11`}
                  placeholder={isRegister ? "Min. 6 characters" : "Enter your password"}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Confirm Password (Register only) */}
            {isRegister && (
              <div>
                <label htmlFor="confirm-password" className="block text-sm font-semibold text-gray-700 mb-1">
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock className={iconCls} />
                  <input
                    id="confirm-password"
                    name="confirm-password"
                    type={showConfirm ? "text" : "password"}
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className={`${inputCls} pr-11`}
                    placeholder="Re-enter your password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm(!showConfirm)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition"
                  >
                    {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {/* Password Match Indicator */}
                {confirmPassword && (
                  <p className={`text-xs mt-1 font-semibold ${password === confirmPassword ? "text-agri-green" : "text-red-500"}`}>
                    {password === confirmPassword ? "✓ Passwords match" : "✗ Passwords do not match"}
                  </p>
                )}
              </div>
            )}

            {/* Forgot Password link (Login only) */}
            {!isRegister && (
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => { setView("forgot"); setError(""); }}
                  className="text-sm font-bold text-agri-green hover:text-agri-dark hover:underline underline-offset-2 transition"
                >
                  Forgot Password?
                </button>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full flex justify-center items-center gap-2 py-3.5 px-4 border border-transparent rounded-xl shadow-lg text-base font-bold text-white bg-agri-green hover:bg-agri-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-agri-green transition transform hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed mt-2"
            >
              {loading && <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />}
              {loading
                ? (isRegister ? "Creating Account..." : "Logging in...")
                : (isRegister ? "Create Account 🚜" : "Login →")}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
