import React, { useState, useEffect, useRef } from "react";
import { Globe, Check, ChevronDown } from "lucide-react";

const SUPPORTED_LANGUAGES = [
  { code: "en", name: "English", nativeName: "English" },
  { code: "hi", name: "Hindi", nativeName: "हिन्दी" },
  { code: "te", name: "Telugu", nativeName: "తెలుగు" },
  { code: "ta", name: "Tamil", nativeName: "தமிழ்" },
  { code: "ml", name: "Malayalam", nativeName: "മലയാളം" },
  { code: "kn", name: "Kannada", nativeName: "ಕನ್ನಡ" },
  { code: "mr", name: "Marathi", nativeName: "मराठी" },
  { code: "bn", name: "Bengali", nativeName: "বাংলা" },
  { code: "gu", name: "Gujarati", nativeName: "ગુજરાતી" },
  { code: "ur", name: "Urdu", nativeName: "اردو" },
];

export default function LanguageSwitcher() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState("en");
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Check cookies on mount to match google translate's selected language
  useEffect(() => {
    const match = document.cookie.match(/googtrans=\/en\/([^;]+)/);
    if (match && match[1]) {
      setCurrentLang(match[1]);
    } else {
      setCurrentLang("en"); // Default
    }
  }, []);

  const changeLanguage = (langCode) => {
    setCurrentLang(langCode);
    setIsOpen(false);

    const domainPart = window.location.hostname !== "localhost" ? `; domain=${window.location.hostname}` : "";
    
    if (langCode === "en") {
      // Clear translation cookies if switching back to English
      document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;${domainPart}`;
      document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
    } else {
      // Set translation cookies
      document.cookie = `googtrans=/en/${langCode}; path=/;${domainPart}`;
      document.cookie = `googtrans=/en/${langCode}; path=/;`;
    }

    // Force a page reload to trigger Google Translate natively using the new cookie
    window.location.reload();
  };

  const selectedLangInfo =
    SUPPORTED_LANGUAGES.find((l) => l.code === currentLang) ||
    SUPPORTED_LANGUAGES[0];

  return (
    <div className="relative inline-block text-left" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 bg-white border border-gray-200 rounded-full py-2 px-3 sm:px-4 h-11 transition-all hover:bg-agri-light hover:border-agri-green/50 hover:shadow-sm"
      >
        <Globe className="w-5 h-5 text-agri-green shrink-0" />
        <span className="font-bold text-sm text-gray-700 hidden sm:block">
          {selectedLangInfo.nativeName}
        </span>
        <ChevronDown className="w-4 h-4 text-gray-500" />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 rounded-2xl shadow-xl bg-white border border-gray-100 p-2 z-[9999] overflow-hidden animate-in fade-in zoom-in duration-200 notranslate" translate="no">
          <div className="max-h-[300px] overflow-y-auto scrollbar-hide">
            {SUPPORTED_LANGUAGES.map((lang) => (
              <button
                key={lang.code}
                onClick={() => changeLanguage(lang.code)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm transition-colors text-left font-medium ${
                  currentLang === lang.code
                    ? "bg-green-50 text-agri-green"
                    : "text-gray-700 hover:bg-gray-50 hover:text-agri-green"
                }`}
              >
                <div className="flex flex-col">
                  <span className="text-base">{lang.nativeName}</span>
                </div>
                {currentLang === lang.code && (
                  <Check className="w-4 h-4 text-agri-green shrink-0" />
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
