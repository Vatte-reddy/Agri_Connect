import React, { useState, useEffect, useRef } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  UserCircle,
  LogOut,
  Tractor,
  ShoppingCart,
  Building,
  Compass,
  Shield,
  Clock,
  FileText,
} from "lucide-react";

export default function ProfileDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        console.error("Failed to parse user", e);
      }
    }

    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  if (!user) {
    return (
      <Link
        to="/login"
        className="flex items-center gap-2 bg-white/20 text-white font-bold px-4 py-2 rounded-full hover:bg-white/30 transition shadow-sm backdrop-blur-md"
      >
        <UserCircle className="w-5 h-5 text-white" />
        <span>Login</span>
      </Link>
    );
  }

  const name = user.name || "User";
  const initials = name.substring(0, 2).toUpperCase();
  const currentRoleRaw = user.role || "FARMER";
  let currentRole = currentRoleRaw;
  if (currentRoleRaw === "ENTERPRISE") {
    currentRole = "Enterprise Role";
  }

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-green-400 rounded-full p-1 border-2 border-transparent hover:border-green-300 transition-all shadow-sm bg-white"
        title="Account & Profiles"
      >
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-white font-black text-sm shadow-inner uppercase tracking-widest">
          {initials}
        </div>
      </button>

      {isOpen && (
        <div 
          translate="yes"
          className="absolute right-0 mt-3 w-64 bg-white rounded-2xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.15)] border border-gray-100 overflow-hidden z-50 animate-fade-in-down origin-top-right"
        >
          <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 border-b border-green-100/50">
            <p className="font-black text-gray-900 truncate">{name}</p>
            <p className="text-xs font-bold text-green-700 bg-green-100/50 inline-block px-2 py-0.5 rounded-full mt-1 border border-green-200">
              {currentRole}
            </p>
            <p className="text-xs font-medium text-gray-500 mt-1 truncate">
              {user.phone}
            </p>
          </div>

          <div className="p-2 space-y-1">
            <p className="text-[10px] uppercase font-bold text-gray-400 px-3 py-1 tracking-wider">
              Switch Portal
            </p>

            {currentRoleRaw !== "ENTERPRISE" && (
              <>
                <Link
                  to="/farmer"
                  onClick={() => setIsOpen(false)}
                  className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-green-700 rounded-xl flex items-center gap-3 transition-colors font-medium border border-transparent hover:border-green-100"
                >
                  <Tractor className="w-4 h-4 text-green-600" />
                  Farmer Dashboard
                </Link>
                <Link
                  to="/farmer/my-appointments"
                  onClick={() => setIsOpen(false)}
                  className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-teal-50 hover:text-teal-700 rounded-xl flex items-center gap-3 transition-colors font-medium border border-transparent hover:border-teal-100"
                >
                  <Clock className="w-4 h-4 text-teal-600" />
                  My Appointments
                </Link>
                <Link
                  to="/farmer/my-notes"
                  onClick={() => setIsOpen(false)}
                  className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-700 rounded-xl flex items-center gap-3 transition-colors font-medium border border-transparent hover:border-emerald-100"
                >
                  <FileText className="w-4 h-4 text-emerald-600" />
                  My Notes
                </Link>
              </>
            )}

            <Link
              to="/consumer"
              onClick={() => setIsOpen(false)}
              className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700 rounded-xl flex items-center gap-3 transition-colors font-medium border border-transparent hover:border-blue-100"
            >
              <ShoppingCart className="w-4 h-4 text-blue-600" />
              Consumer Marketplace
            </Link>

            {currentRoleRaw !== "FARMER" && (
              <>
                <Link
                  to="/enterprise"
                  onClick={() => setIsOpen(false)}
                  className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-indigo-50 hover:text-indigo-700 rounded-xl flex items-center gap-3 transition-colors font-medium border border-transparent hover:border-indigo-100"
                >
                  <Building className="w-4 h-4 text-indigo-600" />
                  Enterprise Tools
                </Link>
                <Link
                  to="/enterprise/my-appointments"
                  onClick={() => setIsOpen(false)}
                  className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-teal-50 hover:text-teal-700 rounded-xl flex items-center gap-3 transition-colors font-medium border border-transparent hover:border-teal-100"
                >
                  <Clock className="w-4 h-4 text-teal-600" />
                  My Appointments
                </Link>
              </>
            )}

            <Link
              to="/meeseva"
              onClick={() => setIsOpen(false)}
              className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-700 rounded-xl flex items-center gap-3 transition-colors font-medium border border-transparent hover:border-orange-100"
            >
              <Compass className="w-4 h-4 text-orange-600" />
              MeeSeva Hub
            </Link>
          </div>

          <div className="p-2 border-t border-gray-100 bg-gray-50">
            <button
              onClick={handleLogout}
              className="w-full text-left px-3 py-2.5 text-sm text-red-600 font-bold hover:bg-red-50 hover:text-red-700 rounded-xl flex items-center gap-3 transition-colors border border-transparent hover:border-red-100"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
