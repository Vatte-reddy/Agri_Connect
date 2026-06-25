import React, { useState, useEffect } from "react";
import { Search, FileText, Plus } from "lucide-react";

export default function MyNotes() {
  const [proposals, setProposals] = useState([]);
  const [customNotes, setCustomNotes] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newNote, setNewNote] = useState({
    transactionType: "Selling (Income)",
    description: "",
    category: "",
    quantity: "",
    rate: ""
  });

  useEffect(() => {
    try {
      const savedProposals = JSON.parse(localStorage.getItem("enterpriseProposals") || "[]");
      setProposals(savedProposals);

      const savedCustom = JSON.parse(localStorage.getItem("customFinancialNotes") || "[]");
      setCustomNotes(savedCustom);
    } catch (e) {
      console.error(e);
    }
  }, []);

  const getMockDetails = (cropName) => {
    if (!cropName) return { rate: 0 };
    const hash = cropName
      .split("")
      .reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const rate = 2000 + (hash % 5000);
    return { rate };
  };

  const handleSaveNote = (e) => {
    e.preventDefault();
    if (!newNote.description || !newNote.category || !newNote.quantity || !newNote.rate) {
      alert("Please fill all fields.");
      return;
    }
    const note = {
      id: Date.now(),
      type: "Custom",
      transactionType: newNote.transactionType || "Selling (Income)",
      description: newNote.description,
      category: newNote.category,
      quantity: Number(newNote.quantity),
      rate: Number(newNote.rate),
      date: new Date().toLocaleDateString()
    };
    const updated = [note, ...customNotes];
    setCustomNotes(updated);
    localStorage.setItem("customFinancialNotes", JSON.stringify(updated));
    setIsModalOpen(false);
    setNewNote({ transactionType: "Selling (Income)", description: "", category: "", quantity: "", rate: "" });
  };

  const combinedData = [
    ...customNotes,
    ...proposals.map(p => ({
      ...p,
      type: "Proposal",
      transactionType: "Selling (Income)",
      description: p.enterpriseName,
      category: p.cropName,
      rate: getMockDetails(p.cropName).rate
    }))
  ].sort((a, b) => b.id - a.id);

  const filteredData = combinedData.filter(item => 
    item.description?.toLowerCase().includes(searchTerm.toLowerCase()) || 
    item.category?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-10 font-sans min-h-[calc(100vh-100px)]">
      {/* Header matching the photo */}
      <div className="mb-8">
        <h1 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight mb-2 uppercase">
          MY <span className="text-green-600">FINANCIAL LEDGER</span>
        </h1>
        <p className="text-gray-500 font-bold text-sm">
          Net earnings and investments from your agricultural activities.
        </p>
      </div>

      {/* Search Bar and Action Bar */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className="relative flex-1 max-w-2xl">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Search by name or type..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-11 pr-4 py-3 rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 shadow-sm font-medium text-gray-700"
          />
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-green-600 hover:bg-green-700 text-white font-bold px-6 py-3 rounded-full flex items-center justify-center gap-2 shadow-sm transition-colors whitespace-nowrap"
        >
          <Plus className="w-5 h-5" />
          Add Custom Note
        </button>
      </div>

      {/* Table Container */}
      <div className="bg-white rounded-[2rem] border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden">
        <div className="overflow-x-auto min-h-[400px] flex flex-col">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-50/50">
                <th className="px-6 py-6 text-xs font-black text-gray-400 uppercase tracking-widest">
                  SL NO.
                </th>
                <th className="px-6 py-6 text-xs font-black text-gray-400 uppercase tracking-widest">
                  DATE
                </th>
                <th className="px-6 py-6 text-xs font-black text-gray-400 uppercase tracking-widest">
                  DESCRIPTION
                </th>
                <th className="px-6 py-6 text-xs font-black text-gray-400 uppercase tracking-widest">
                  CATEGORY
                </th>
                <th className="px-6 py-6 text-xs font-black text-gray-400 uppercase tracking-widest">
                  QTY
                </th>
                <th className="px-6 py-6 text-xs font-black text-gray-400 uppercase tracking-widest text-right">
                  RATE (₹)
                </th>
                <th className="px-6 py-6 text-xs font-black text-gray-400 uppercase tracking-widest text-right">
                  NET AMOUNT
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredData.length > 0 ? (
                filteredData.map((item, idx) => {
                  const netAmount = (item.quantity * item.rate).toLocaleString();
                  const isExpense = item.transactionType === "Buying (Expense)";
                  return (
                    <tr key={item.id} className="hover:bg-gray-50/50 transition-colors border-b border-gray-50 last:border-0 group">
                      <td className="px-6 py-5 text-sm font-bold text-gray-900">
                        {(idx + 1).toString().padStart(2, '0')}
                      </td>
                      <td className="px-6 py-5 text-sm font-medium text-gray-500">
                        {item.date}
                      </td>
                      <td className="px-6 py-5">
                        <div className="font-bold text-gray-900 group-hover:text-green-600 transition-colors">
                          {item.type === "Custom" ? item.description : "Smart Selling Contract"}
                        </div>
                        <div className={`text-xs font-bold mt-0.5 ${isExpense ? "text-red-500" : "text-green-500"}`}>
                          {item.type === "Custom" ? item.transactionType : "Selling (Income)"}
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold border uppercase tracking-wider ${isExpense ? "bg-red-50 text-red-700 border-red-100" : "bg-green-50 text-green-700 border-green-100"}`}>
                          {item.category}
                        </span>
                      </td>
                      <td className="px-6 py-5 text-sm font-bold text-gray-700">
                        {item.quantity.toLocaleString()} {item.type === "Proposal" ? "Kg" : "Units"}
                      </td>
                      <td className="px-6 py-5 text-sm font-medium text-gray-500 text-right">
                        {item.rate.toLocaleString()}
                      </td>
                      <td className={`px-6 py-5 text-sm font-black text-right ${isExpense ? "text-red-600" : "text-gray-900"}`}>
                        {isExpense ? "-" : "+"}₹{netAmount}
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="7" className="px-6 py-24 text-center">
                    <div className="flex flex-col items-center justify-center text-gray-400 h-full w-full">
                      <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center mb-4 border border-gray-100 shadow-sm">
                        <FileText className="w-8 h-8 text-gray-300" />
                      </div>
                      <p className="italic font-medium text-gray-400">
                        No financial transactions found yet.
                      </p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
          
          <div className="mt-auto px-6 py-5 bg-gray-50/30 flex justify-center gap-10 border-t border-gray-100">
            <span className="text-xs font-black text-green-600 uppercase tracking-widest flex items-center gap-1.5 cursor-pointer hover:text-green-700 transition">
              <span className="text-green-400">›</span> DIGITAL RECEIPTS VERIFIED
            </span>
            <span className="text-xs font-black text-green-600 uppercase tracking-widest flex items-center gap-1.5 cursor-pointer hover:text-green-700 transition">
              <span className="text-green-400">›</span> GST COMPLIANT LOGS
            </span>
            <span className="text-xs font-black text-green-600 uppercase tracking-widest flex items-center gap-1.5 cursor-pointer hover:text-green-700 transition">
              <span className="text-green-400">›</span> SECURE CLOUD STORAGE
            </span>
          </div>
        </div>
      </div>

      {/* Add Custom Note Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white max-w-md w-full rounded-3xl shadow-2xl p-6 lg:p-8 border border-gray-100 animate-slide-up">
            <h2 className="text-2xl font-black text-gray-900 mb-6 flex items-center gap-2">
              <FileText className="w-6 h-6 text-green-600" /> Add Custom Note
            </h2>
            <form onSubmit={handleSaveNote} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Transaction Type</label>
                <select
                  value={newNote.transactionType}
                  onChange={(e) => setNewNote({ ...newNote, transactionType: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl p-3 focus:border-green-500 outline-none focus:ring-1 focus:ring-green-500 font-medium bg-white"
                >
                  <option value="Selling (Income)">Selling (Income)</option>
                  <option value="Buying (Expense)">Buying (Expense)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Description</label>
                <input
                  type="text"
                  placeholder="e.g. Local Mandi Sale"
                  value={newNote.description}
                  onChange={(e) => setNewNote({ ...newNote, description: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl p-3 focus:border-green-500 outline-none focus:ring-1 focus:ring-green-500 font-medium"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Category</label>
                <input
                  type="text"
                  placeholder="e.g. Tomato, Corn"
                  value={newNote.category}
                  onChange={(e) => setNewNote({ ...newNote, category: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl p-3 focus:border-green-500 outline-none focus:ring-1 focus:ring-green-500 font-medium"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Quantity</label>
                  <input
                    type="number"
                    placeholder="e.g. 50"
                    value={newNote.quantity}
                    onChange={(e) => setNewNote({ ...newNote, quantity: e.target.value })}
                    className="w-full border border-gray-200 rounded-xl p-3 focus:border-green-500 outline-none focus:ring-1 focus:ring-green-500 font-medium"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Rate (₹)</label>
                  <input
                    type="number"
                    placeholder="e.g. 1500"
                    value={newNote.rate}
                    onChange={(e) => setNewNote({ ...newNote, rate: e.target.value })}
                    className="w-full border border-gray-200 rounded-xl p-3 focus:border-green-500 outline-none focus:ring-1 focus:ring-green-500 font-medium"
                  />
                </div>
              </div>
              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-600 font-bold py-3 rounded-xl transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-xl transition-colors shadow-sm"
                >
                  Save Note
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
