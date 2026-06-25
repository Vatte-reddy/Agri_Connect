import React from "react";
import { Sun, CloudRain, MapPin, Search, Building } from "lucide-react";
import { Link } from "react-router-dom";

export default function Dashboard() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pb-20">
      {/* Greeting Banner */}
      <div className="bg-agri-green rounded-3xl p-8 md:p-10 text-white mt-8 mb-12 shadow-xl relative overflow-hidden">
        {/* Background Decorative patterns */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -translate-y-1/2 translate-x-1/3 blur-2xl"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white opacity-5 rounded-full translate-y-1/3 -translate-x-1/4 blur-xl"></div>

        <div className="relative z-10">
          <h1 className="text-3xl md:text-4xl font-black mb-2 tracking-tight">
            Hello, Farmer!
          </h1>
          <p className="text-green-50 font-medium text-lg max-w-xl">
            Your crops are looking good today. Check latest mandi prices below.
          </p>

          <div className="flex gap-4 mt-6">
            <div className="flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-2 rounded-full border border-white/20">
              <Sun className="w-4 h-4 text-yellow-300" />
              <span className="font-bold text-sm">32°C Sunny</span>
            </div>
            <div className="flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-2 rounded-full border border-white/20">
              <MapPin className="w-4 h-4 text-white" />
              <span className="font-bold text-sm">Hyderabad, TS</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-between items-end mb-6">
        <h2 className="text-2xl font-black text-gray-900 tracking-tight">
          Explore Modules
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        <ModuleCard
          icon="🌤️"
          color="bg-blue-500"
          title="Weather Predictions"
          description="Simulate weather impacts"
          link="/farmer/ai/weather"
        />
        <ModuleCard
          icon="🛍️"
          color="bg-agri-green"
          title="Crop Marketplace"
          description="Direct selling UI"
          link="/farmer/smart-selling"
        />
        <ModuleCard
          icon="✨"
          color="bg-purple-500"
          title="Disease Predictor"
          description="AI-powered plant diagnosis"
          link="/farmer/ai/disease-detection"
        />
        <ModuleCard
          icon="ℹ️"
          color="bg-orange-500"
          title="Govt Schemes Advisor"
          description="Check subsidy eligibility"
          link="/farmer/ai/govt-schemes"
        />
        <ModuleCard
          icon="📈"
          color="bg-teal-500"
          title="Mandi Price Forecaster"
          description="Track & predict live rates"
          link="/farmer/mandi"
        />
        <ModuleCard
          icon="📖"
          color="bg-emerald-500"
          title="Crop Yield Predictor"
          description="Step-by-step smart tips"
          link="/farmer/ai/crop-guidance"
        />
        <ModuleCard
          icon="🚚"
          color="bg-indigo-500"
          title="Rental Cost Estimator"
          description="Pricing for tractors/tools"
          link="/farmer/ai/equipment-rental"
        />
        <ModuleCard
          icon="💬"
          color="bg-pink-500"
          title="Community Insights"
          description="Connect with fellow farmers"
          link="/farmer/community"
        />
      </div>
    </div>
  );
}

function ModuleCard({ icon, color, title, description, link }) {
  return (
    <Link
      to={link}
      className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center group relative overflow-hidden"
    >
      {link.includes("/ai/") && (
        <div className="absolute top-3 right-3 w-2 h-2 rounded-full bg-purple-500 animate-pulse shadow-[0_0_8px_rgb(168,85,247)]"></div>
      )}
      <div
        translate="no"
        className={`w-16 h-16 ${color} rounded-2xl flex items-center justify-center text-2xl text-white font-bold mb-4 shadow-md group-hover:scale-110 transition-transform notranslate`}
      >
        {icon}
      </div>
      <h3 className="font-bold text-gray-900 mb-1 leading-tight">{title}</h3>
      <p className="text-xs text-gray-500 font-medium">{description}</p>
    </Link>
  );
}
