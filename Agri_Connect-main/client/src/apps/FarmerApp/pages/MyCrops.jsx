import { useState, useEffect } from "react";
import { Plus, Camera, X, Trash2 } from "lucide-react";

export default function MyCrops() {
  const [myCrops, setMyCrops] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isPosting, setIsPosting] = useState(false);
  const [newCrop, setNewCrop] = useState({
    name: "",
    quantity: "",
    price: "",
    type: "Grains",
    image: null,
    emoji: "🌱",
  });

  const fetchCrops = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user") || "{}");
      if (!user._id) return;
      
      const res = await fetch(`${import.meta.env.VITE_BACK_END}/crops/farmer/${user._id}`);
      if (res.ok) {
        const data = await res.json();
        setMyCrops(data);
      }
    } catch (e) {
      console.error("Failed to fetch crops", e);
    }
  };

  useEffect(() => {
    fetchCrops();
  }, []);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewCrop({ ...newCrop, image: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleListCrop = async () => {
    if (!newCrop.name || !newCrop.quantity || !newCrop.price) {
      alert("Please fill out all fields!");
      return;
    }
    setIsPosting(true);
    try {
      const user = JSON.parse(localStorage.getItem("user") || "{}");
      
      const payload = {
        name: newCrop.name,
        quantity_kg: Number(newCrop.quantity),
        price_per_kg: Number(newCrop.price),
        farmer_id: user._id,
        image_url: newCrop.image,
        type: newCrop.type,
      };

      const res = await fetch(`${import.meta.env.VITE_BACK_END}/crops/add`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      
      if (res.ok) {
        alert(`${newCrop.name} successfully listed on the consumer marketplace!`);
        setIsModalOpen(false);
        setNewCrop({
          name: "",
          quantity: "",
          price: "",
          type: "Grains",
          image: null,
          emoji: "🌱",
        });
        fetchCrops();
      } else {
        alert("Failed to list crop");
      }
    } catch (error) {
       console.error(error);
       alert("Error listing crop");
    } finally {
      setIsPosting(false);
    }
  };

  const handleDeleteCrop = async (cropId) => {
    if(!window.confirm("Are you sure you want to remove this crop?")) return;
    try {
       const user = JSON.parse(localStorage.getItem("user") || "{}");
       const res = await fetch(`${import.meta.env.VITE_BACK_END}/crops/${cropId}`, {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ farmer_id: user._id })
       });
       if(res.ok) {
          alert("Crop removed successfully");
          fetchCrops();
       } else {
          alert("Failed to remove crop");
       }
    } catch(err) {
       console.error("Error deleting crop", err);
       alert("Error removing crop");
    }
  };

  return (
    <div className="w-full min-h-screen bg-gray-50/50 pb-20">
      <div className="pt-16 pb-12 flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-4 tracking-tight">
          Manage <span className="text-agri-green">My Crops</span>
        </h1>
        <p className="text-gray-500 font-medium max-w-xl text-lg">
          Add crops to the marketplace or manage the ones you have already listed.
        </p>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 flex justify-between items-center sm:flex-row flex-col gap-4">
           <div>
              <h3 className="font-bold text-gray-900 mb-2">
                Sell Directly to Consumers
              </h3>
              <p className="text-sm text-gray-500">
                List your fresh harvest on the farm-to-door consumer app and set
                your own price per kg.
              </p>
           </div>
           <button
             onClick={() => setIsModalOpen(true)}
             className="bg-agri-green text-white font-bold py-3.5 px-6 rounded-xl hover:bg-agri-dark transition-colors flex items-center justify-center gap-2 shadow-sm whitespace-nowrap"
           >
             <Plus className="w-5 h-5" /> List New Crop
           </button>
        </div>

        <div>
          <h2 className="text-xl font-black text-gray-900 tracking-tight mb-4 flex items-center gap-2">
            <span>🛒</span>
            My Active Listings
          </h2>
          
          {myCrops.length === 0 ? (
            <div className="bg-gray-50 rounded-3xl p-12 border-2 border-dashed border-gray-200 flex flex-col items-center justify-center text-center">
              <p className="text-gray-500 font-medium mb-1">
                You haven't listed any crops yet.
              </p>
              <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">
                Click "List New Crop" to get started
              </p>
            </div>
          ) : (
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               {myCrops.map((crop) => (
                 <div
                   key={crop._id}
                   className="bg-white p-6 rounded-2xl flex items-center gap-4 shadow-sm border border-gray-100 relative group transition-all hover:shadow-md hover:border-agri-green/30"
                 >
                   <div className="w-16 h-16 rounded-xl bg-gray-50 flex items-center justify-center shrink-0 border border-gray-100 overflow-hidden">
                     {crop.image_url ? (
                        <img src={crop.image_url} alt={crop.name} className="w-full h-full object-cover" />
                     ) : (
                        <span className="text-3xl">🌱</span>
                     )}
                   </div>
                   <div className="flex-1 min-w-0">
                     <h4 className="font-bold text-gray-900 truncate text-lg">
                       {crop.name}
                     </h4>
                     <p className="text-sm text-gray-500 font-medium">
                       ₹{crop.price_per_kg}/kg • {crop.quantity_kg} kg
                     </p>
                     {crop.status === 'AVAILABLE' && (
                        <span className="inline-block mt-2 px-2.5 py-1 bg-green-50 text-green-700 text-xs font-bold rounded-md">Fully Available</span>
                     )}
                   </div>
                   <button 
                      onClick={() => handleDeleteCrop(crop._id)}
                      className="w-10 h-10 bg-red-50 text-red-500 rounded-full flex items-center justify-center hover:bg-red-500 hover:text-white transition-colors absolute top-4 right-4 opacity-0 group-hover:opacity-100"
                      title="Remove Crop"
                   >
                     <Trash2 className="w-5 h-5" />
                   </button>
                 </div>
               ))}
             </div>
          )}
        </div>
      </div>

       {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden animate-slide-up flex flex-col max-h-[90vh]">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
              <h2 className="text-2xl font-black text-gray-900 flex items-center gap-2">
                <span>🌽</span> List Crop
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-gray-400 hover:text-red-500"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-5 overflow-y-auto">
              <div className="border-2 border-dashed border-gray-300 rounded-2xl p-4 text-center hover:bg-gray-50 transition cursor-pointer relative group">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                />
                {newCrop.image ? (
                  <div className="relative h-32 w-full rounded-xl overflow-hidden">
                    <img
                      src={newCrop.image}
                      alt="Crop Preview"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                      <span className="text-white font-bold bg-black/50 px-3 py-1 rounded">
                        Change Photo
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="py-6 flex flex-col items-center justify-center gap-2">
                    <Camera className="w-8 h-8 text-gray-400" />
                    <p className="font-bold text-gray-600">Upload Crop Photo</p>
                    <p className="text-xs text-gray-400">
                      Buyers love seeing fresh photos!
                    </p>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-gray-700 font-bold mb-2">
                  Crop Name
                </label>
                <input
                  type="text"
                  value={newCrop.name}
                  onChange={(e) =>
                    setNewCrop({ ...newCrop, name: e.target.value })
                  }
                  className="w-full border border-gray-200 rounded-xl p-3 focus:border-agri-green focus:ring-2 focus:ring-agri-green/20 outline-none transition"
                  placeholder="e.g. Premium Basmati Rice"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 font-bold mb-2">
                    Quantity (Kg)
                  </label>
                  <input
                    type="number"
                    value={newCrop.quantity}
                    onChange={(e) =>
                      setNewCrop({ ...newCrop, quantity: e.target.value })
                    }
                    className="w-full border border-gray-200 rounded-xl p-3 focus:border-agri-green focus:ring-2 focus:ring-agri-green/20 outline-none transition"
                    placeholder="100"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-bold mb-2">
                    Price/Kg (₹)
                  </label>
                  <input
                    type="number"
                    value={newCrop.price}
                    onChange={(e) =>
                      setNewCrop({ ...newCrop, price: e.target.value })
                    }
                    className="w-full border border-gray-200 rounded-xl p-3 focus:border-agri-green focus:ring-2 focus:ring-agri-green/20 outline-none transition"
                    placeholder="40"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-bold mb-2">
                  Category
                </label>
                <select
                  value={newCrop.type}
                  onChange={(e) =>
                    setNewCrop({ ...newCrop, type: e.target.value })
                  }
                  className="w-full border border-gray-200 rounded-xl p-3 focus:border-agri-green focus:ring-2 focus:ring-agri-green/20 outline-none transition appearance-none cursor-pointer"
                >
                  <option value="Grains">Grains 🌾</option>
                  <option value="Vegetables">Vegetables 🍅</option>
                  <option value="Fruits">Fruits 🥭</option>
                  <option value="Leafy">Leafy 🥬</option>
                </select>
              </div>

              <button
                disabled={isPosting}
                onClick={handleListCrop}
                className={`w-full mt-4 py-4 text-white font-bold text-lg rounded-xl transition shadow-lg flex items-center justify-center gap-2 ${isPosting ? "bg-gray-400" : "bg-agri-green hover:bg-agri-dark"}`}
              >
                {isPosting ? "Publishing..." : "Publish to Market"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
