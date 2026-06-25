import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Landmark, Search, Filter, CheckCircle2, AlertCircle, Clock, ExternalLink, ChevronRight, BookOpen } from "lucide-react";

// Initial mock data simulating a live government schemes feed
const specificSchemes = [
  {
    id: 1,
    title: "Pradhan Mantri Kisan Samman Nidhi (PM-KISAN)",
    category: "Financial Support",
    benefit: "₹6,000 per year in 3 equal installments",
    description: "An initiative by the government of India in which all farmers will get up to ₹6,000 per year as minimum income support. The amount is directly transferred to the bank accounts of the beneficiaries.",
    eligibility: "Small & Marginal Farmers (up to 2 hectares)",
    tags: ["Direct Benefit Transfer", "Income Support"],
    deadline: "Open Year Round",
    status: "Active",
    color: "from-green-500 to-emerald-600",
    link: "https://pmkisan.gov.in/"
  },
  {
    id: 2,
    title: "Pradhan Mantri Fasal Bima Yojana (PMFBY)",
    category: "Crop Insurance",
    benefit: "Comprehensive coverage against crop failure",
    description: "Provides insurance cover and financial support to farmers in the event of failure of any of the notified crops as a result of natural calamities, pests & diseases.",
    eligibility: "All farmers growing notified crops in notified areas",
    tags: ["Insurance", "Risk Mitigation"],
    deadline: "15 Days Left (Kharif Season)",
    status: "Urgent",
    color: "from-blue-500 to-indigo-600",
    link: "https://pmfby.gov.in/"
  },
  {
    id: 3,
    title: "Kisan Credit Card (KCC)",
    category: "Credit & Loans",
    benefit: "Low-interest collateral-free loans up to ₹1.6 Lakhs",
    description: "Aims to provide adequate and timely credit support from the banking system under a single window with flexible and simplified procedure to the farmers for their cultivation and other needs.",
    eligibility: "All farmers, tenant farmers, self-help groups",
    tags: ["Credit", "Low Interest"],
    deadline: "Open Year Round",
    status: "Active",
    color: "from-orange-500 to-red-600",
    link: "https://www.myscheme.gov.in/schemes/kcc"
  },
  {
    id: 4,
    title: "Pradhan Mantri Krishi Sinchayee Yojana (PMKSY)",
    category: "Irrigation Subsidies",
    benefit: "Up to 55% subsidy on Micro Irrigation setups",
    description: "Focuses on expanding cultivable area under assured irrigation, improving on-farm water use efficiency to reduce wastage of water, and enhancing precision-irrigation and other water saving technologies ('More crop per drop').",
    eligibility: "All farmers, with preference to small and marginal",
    tags: ["Irrigation", "Subsidy"],
    deadline: "Check Local Agriculture Office",
    status: "Active",
    color: "from-cyan-500 to-blue-600",
    link: "https://pmksy.gov.in/"
  },
  {
    id: 5,
    title: "Sub-Mission on Agricultural Mechanization (SMAM)",
    category: "Equipment Grants",
    benefit: "40% to 80% subsidy on farm machinery",
    description: "Promotes agricultural mechanization among small and marginal farmers, improving productivity through the use of modern machinery like tractors, power tillers, and harvesters.",
    eligibility: "Small, marginal, SC/ST, and women farmers",
    tags: ["Machinery", "Modernization"],
    deadline: "Funds Nearly Exhausted",
    status: "Ending Soon",
    color: "from-purple-500 to-pink-600",
    link: "https://agrimachinery.nic.in/"
  },
  {
    id: 6,
    title: "Soil Health Card Scheme",
    category: "Agricultural Services",
    benefit: "Free systematic soil testing & expert recommendations",
    description: "Assessing the current status of soil health and, when used over time, determining changes in soil health that are affected by land management. Issued every 2 years to farmers.",
    eligibility: "All farmers across India",
    tags: ["Testing", "Yield Improvement"],
    deadline: "Open Year Round",
    status: "Active",
    color: "from-amber-500 to-orange-600",
    link: "https://soilhealth.dac.gov.in/"
  }
];

export default function GovtSchemes() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", ...Array.from(new Set(specificSchemes.map(s => s.category)))];

  const filteredSchemes = specificSchemes.filter((scheme) => {
    const matchesSearch = scheme.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          scheme.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          scheme.tags.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()));
                          
    const matchesCategory = selectedCategory === "All" || scheme.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-8 text-gray-900 font-sans min-h-[calc(100vh-100px)] flex flex-col">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div className="flex items-center gap-4">
          <Link
            to="/farmer/dashboard"
            className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500"
          >
            <ArrowLeft className="w-6 h-6" />
          </Link>
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center text-white shadow-xl shadow-orange-500/20">
            <Landmark className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight flex items-center gap-2">
              National Government Schemes
              <span className="bg-orange-100 text-orange-700 text-[10px] uppercase font-black px-2 py-0.5 rounded-full tracking-widest flex items-center gap-1 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></span>
                Live Portal
              </span>
            </h1>
            <p className="text-gray-500 font-medium text-sm mt-1">
              Explore subsidies, loans, and financial aid specifically tailored for Indian farmers.
            </p>
          </div>
        </div>

        <div className="bg-white px-5 py-3 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-3">
            <BookOpen className="w-5 h-5 text-gray-400" />
            <div>
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest block">Available Schemes</span>
              <span className="text-xl font-black text-orange-600 tracking-tight">{specificSchemes.length} Active</span>
            </div>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="flex-1 relative">
          <Search className="w-5 h-5 text-gray-400 absolute left-5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search for schemes, subsidies, or keywords (e.g. Subsidy)..."
            className="w-full bg-white border border-gray-200 rounded-2xl py-4 pl-14 pr-6 font-medium text-gray-700 outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 transition-all shadow-sm text-base md:text-lg"
          />
        </div>
        
        <div className="relative shrink-0">
          <Filter className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2 z-10" />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full md:w-auto appearance-none bg-white border border-gray-200 rounded-2xl py-4 pl-12 pr-12 font-bold text-gray-700 outline-none cursor-pointer hover:border-gray-300 shadow-sm transition-colors text-base relative z-0 focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500 z-10">
            <ChevronRight className="w-5 h-5 rotate-90" />
          </div>
        </div>
      </div>

      {/* Grid of Schemes */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSchemes.length > 0 ? (
          filteredSchemes.map((scheme) => (
            <div
              key={scheme.id}
              className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 flex flex-col group hover:shadow-xl hover:border-orange-200 transition-all duration-300 transform hover:-translate-y-1"
            >
              {/* Header Gradient */}
              <div className={`h-2 w-full bg-gradient-to-r ${scheme.color}`}></div>
              
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 bg-gray-50 px-2.5 py-1 rounded-md border border-gray-100">
                    {scheme.category}
                  </span>
                  
                  {scheme.status === "Urgent" ? (
                    <span className="flex items-center gap-1 text-[10px] font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded-full border border-red-100 uppercase animate-pulse">
                      <Clock className="w-3 h-3" /> {scheme.status}
                    </span>
                  ) : scheme.status === "Ending Soon" ? (
                    <span className="flex items-center gap-1 text-[10px] font-bold text-orange-600 bg-orange-50 px-2 py-0.5 rounded-full border border-orange-100 uppercase">
                      <AlertCircle className="w-3 h-3" /> {scheme.status}
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 text-[10px] font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded-full border border-green-100 uppercase">
                      <CheckCircle2 className="w-3 h-3" /> {scheme.status}
                    </span>
                  )}
                </div>

                <h3 className="font-black text-xl text-gray-900 tracking-tight leading-tight mb-3">
                  {scheme.title}
                </h3>
                
                <p className="text-gray-500 text-sm font-medium mb-4 line-clamp-3">
                  {scheme.description}
                </p>

                <div className="mt-auto flex flex-col gap-3">
                  <div className="bg-orange-50/50 rounded-xl p-3 border border-orange-100">
                    <span className="text-[10px] font-bold text-orange-800/60 uppercase tracking-widest block mb-0.5">Core Benefit</span>
                    <span className="text-orange-700 font-bold text-sm tracking-tight leading-tight block">{scheme.benefit}</span>
                  </div>

                  <div className="flex flex-col gap-1.5 mt-2">
                     <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3 text-gray-400" /> Eligibility
                     </span>
                     <span className="text-xs font-bold text-gray-700">{scheme.eligibility}</span>
                  </div>
                  
                  <div className="flex flex-col gap-1.5">
                     <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1">
                        <Clock className="w-3 h-3 text-gray-400" /> Deadline / Status
                     </span>
                     <span className={`text-xs font-bold ${scheme.status === 'Urgent' ? 'text-red-600' : 'text-gray-700'}`}>
                       {scheme.deadline}
                     </span>
                  </div>
                </div>

                {/* Footer Actions */}
                <div className="mt-6 pt-5 border-t border-gray-50 flex items-center justify-between">
                  <div className="flex gap-1.5 flex-wrap">
                    {scheme.tags.slice(0, 2).map((tag, i) => (
                      <span key={i} className="text-[9px] font-black uppercase text-gray-500 bg-gray-100 px-2 py-1 rounded">
                        #{tag}
                      </span>
                    ))}
                  </div>
                  <a 
                    href={scheme.link} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="flex items-center gap-1.5 text-sm font-bold text-orange-600 hover:text-orange-700 transition-colors group/btn"
                  >
                    Apply <ExternalLink className="w-4 h-4 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5 transition-transform" />
                  </a>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-20 text-center flex flex-col items-center">
            <Landmark className="w-16 h-16 text-gray-300 mb-4" />
            <h3 className="text-xl font-bold text-gray-600">No matching schemes found</h3>
            <p className="text-gray-400 font-medium">Try adjusting your filters or search terms.</p>
          </div>
        )}
      </div>
    </div>
  );
}
