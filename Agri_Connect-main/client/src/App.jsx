import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

// Import our new apps
import FarmerApp from "./apps/FarmerApp";
import ConsumerApp from "./apps/ConsumerApp";
import MeeSevaDashboard from "./apps/MeeSevaDashboard";
import EnterpriseDashboard from "./apps/EnterpriseDashboard";
import EnterpriseMyAppointments from "./apps/EnterpriseDashboard/MyAppointments";
import EnterpriseFertilizerDealer from "./apps/EnterpriseDashboard/FertilizerDealer";
import AdminDashboard from "./apps/AdminDashboard";
import Auth from "./pages/Auth";
import UserProfile from "./pages/UserProfile";
import Payment from "./pages/Payment";
import Orders from "./pages/Orders";
import KYC from "./pages/KYC";
import Bank from "./pages/Bank";
import LanguageSwitcher from "./components/LanguageSwitcher";
import GlobalVoiceAssistant from "./components/GlobalVoiceAssistant";

// Simple wrappers to keep structure
const FarmerLayout = ({ children }) => (
  <div className="font-sans">{children}</div>
);
const ConsumerLayout = ({ children }) => (
  <div className="font-sans">{children}</div>
);
const MeeSevaLayout = ({ children }) => (
  <div className="font-sans">{children}</div>
);
const EnterpriseLayout = ({ children }) => (
  <div className="font-sans">{children}</div>
);
const AdminLayout = ({ children }) => (
  <div className="font-sans">{children}</div>
);

function App() {
  const [isLoggedIn, setIsLoggedIn] = React.useState(!!localStorage.getItem("token"));
  const [user, setUser] = React.useState(
    localStorage.getItem("user") ? JSON.parse(localStorage.getItem("user")) : null
  );

  React.useEffect(() => {
    const checkAuth = () => {
      setIsLoggedIn(!!localStorage.getItem("token"));
      setUser(
        localStorage.getItem("user") ? JSON.parse(localStorage.getItem("user")) : null
      );
    };
    window.addEventListener("storage", checkAuth);
    return () => window.removeEventListener("storage", checkAuth);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setIsLoggedIn(false);
    setUser(null);
    window.location.href = "/";
  };

  return (
    <BrowserRouter>
      <div className="App">
        <Routes>
          <Route path="/login" element={<Auth isRegister={false} />} />
          <Route path="/register" element={<Auth isRegister={true} />} />
          <Route path="/profile" element={<UserProfile />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/kyc" element={<KYC />} />
          <Route path="/bank" element={<Bank />} />

          <Route
            path="/"
            element={
              <div className="min-h-screen bg-gray-50 flex flex-col p-4 relative font-sans">
                {/* Auth Navigation */}
                <div className="absolute top-4 right-4 flex space-x-4 z-10 items-center">
                  <LanguageSwitcher />
                  {isLoggedIn ? (
                    <>
                      <Link
                        to="/profile"
                        className="px-5 py-2 text-gray-700 font-bold hover:text-agri-dark transition bg-white border border-gray-200 rounded-lg shadow-sm"
                      >
                        My Profile
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="px-5 py-2 bg-red-500 text-white font-bold rounded-lg hover:bg-red-600 transition shadow-lg transform hover:-translate-y-1"
                      >
                        Logout
                      </button>
                    </>
                  ) : (
                    <>
                      <Link
                        to="/login"
                        className="px-5 py-2 text-agri-green font-bold hover:text-agri-dark transition"
                      >
                        Login
                      </Link>
                      <Link
                        to="/register"
                        className="px-5 py-2 bg-agri-green text-white font-bold rounded-lg hover:bg-agri-dark transition shadow-lg transform hover:-translate-y-1"
                      >
                        Register Account
                      </Link>
                    </>
                  )}
                </div>

                <div className="flex-1 flex flex-col items-center justify-center py-12">
                  <h1 className="text-5xl font-black text-agri-green mb-2 text-center tracking-tight">
                    AgriConnect <span className="text-gray-900">Platform</span>
                  </h1>
                  <p className="text-gray-500 font-medium mb-12 text-lg">
                    Select your portal based on your ecosystem role.
                  </p>

                  <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* SUPPLY SIDE SECTION */}
                    <div className="bg-green-50/50 p-6 sm:p-8 rounded-3xl border-2 border-green-100 flex flex-col gap-6">
                      <h3 className="text-lg font-black text-green-800 tracking-widest uppercase flex items-center gap-2 border-b-2 border-green-200 pb-2">
                        <span>📤</span> Supply Side: Sell Crops
                      </h3>

                      {user?.role !== "ENTERPRISE" && (
                        <Link
                          to="/farmer"
                          className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-start gap-4 hover:shadow-xl hover:border-green-500 transition transform hover:-translate-y-1 group"
                        >
                          <div 
                            className="w-20 h-20 bg-green-50 rounded-2xl flex items-center justify-center shadow-sm group-hover:scale-110 group-hover:shadow-md transition-all duration-300 notranslate border border-green-100/50"
                            translate="no"
                          >
                            <span className="text-4xl">👨‍🌾</span>
                          </div>
                          <div>
                            <h2 className="font-bold text-2xl text-gray-900 mb-1">
                              Farmer Role
                            </h2>
                            <div className="text-sm text-green-600 font-bold mb-2">
                              Sell Crops Directly
                            </div>
                            <p className="text-sm text-gray-500 leading-relaxed">
                              Access the zero-learning-curve dashboard to list
                              your harvest, view secure payments, and track
                              pickups.
                            </p>
                          </div>
                        </Link>
                      )}
                    </div>

                    {/* DEMAND SIDE SECTION */}
                    <div className="bg-blue-50/50 p-6 sm:p-8 rounded-3xl border-2 border-blue-100 flex flex-col gap-6">
                      <h3 className="text-lg font-black text-blue-800 tracking-widest uppercase flex items-center gap-2 border-b-2 border-blue-200 pb-2">
                        <span>📥</span> Demand Side: Buy Crops
                      </h3>

                      <Link
                        to="/consumer"
                        className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-start gap-4 hover:shadow-xl hover:border-blue-500 transition transform hover:-translate-y-1 group"
                      >
                        <div 
                          className="w-20 h-20 bg-blue-50 rounded-2xl flex items-center justify-center shadow-sm group-hover:scale-110 group-hover:shadow-md transition-all duration-300 notranslate border border-blue-100/50"
                          translate="no"
                        >
                          <span className="text-4xl">🛒</span>
                        </div>
                        <div>
                          <h2 className="font-bold text-2xl text-gray-900 mb-1">
                            Consumer Role
                          </h2>
                          <div className="text-sm text-blue-600 font-bold mb-2">
                            Buy Fresh Crops
                          </div>
                          <p className="text-sm text-gray-500 leading-relaxed">
                            Browse verified local farmers, add fresh produce to
                            your cart, and checkout using our secure payment
                            system.
                          </p>
                        </div>
                      </Link>

                      {user?.role !== "FARMER" && (
                        <Link
                          to="/enterprise"
                          className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-start gap-4 hover:shadow-xl hover:border-indigo-500 transition transform hover:-translate-y-1 group"
                        >
                          <div 
                            className="w-20 h-20 bg-indigo-50 rounded-2xl flex items-center justify-center shadow-sm group-hover:scale-110 group-hover:shadow-md transition-all duration-300 notranslate border border-indigo-100/50"
                            translate="no"
                          >
                            <span className="text-4xl">📈</span>
                          </div>
                          <div>
                            <h2 className="font-bold text-2xl text-gray-900 mb-1">
                              Enterprise Role
                            </h2>
                            <div className="text-sm text-indigo-600 font-bold mb-2">
                              Buy Crops in Bulk
                            </div>
                            <p className="text-sm text-gray-500 leading-relaxed">
                              Access real-time price forecasting, bulk contract
                              auctions, and AI-driven supply chain matching.
                            </p>
                          </div>
                        </Link>
                      )}
                    </div>

                    {/* ECOSYSTEM / ADMIN */}
                    <div className="bg-gray-100 p-6 sm:p-8 rounded-3xl border-2 border-gray-200 md:col-span-2 flex flex-col gap-6 mt-4">
                      <h3 className="text-lg font-black text-gray-700 tracking-widest uppercase flex items-center gap-2 border-b-2 border-gray-300 pb-2">
                        <span>⚙️</span> Platform Operations
                      </h3>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Link
                          to="/meeseva"
                          className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 flex items-start gap-4 hover:shadow-xl hover:border-orange-500 transition transform hover:-translate-y-1 group"
                        >
                          <div 
                            className="w-20 h-20 bg-orange-50 rounded-2xl flex items-center justify-center shadow-sm group-hover:scale-110 group-hover:shadow-md transition-all duration-300 notranslate border border-orange-100/50"
                            translate="no"
                          >
                            <span className="text-4xl">🏛️</span>
                          </div>
                          <div>
                            <h2 className="font-bold text-xl text-gray-900 mb-1">
                              MeeSeva Agent Role
                            </h2>
                            <p className="text-sm text-gray-500 leading-relaxed">
                              Assist offline farmers to sell crops and consumers
                              to pay via cash/UPI gateways.
                            </p>
                          </div>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            }
          />

          <Route
            path="/farmer/*"
            element={
              <FarmerLayout>
                <FarmerApp />
              </FarmerLayout>
            }
          />
          <Route
            path="/consumer/*"
            element={
              <ConsumerLayout>
                <ConsumerApp />
              </ConsumerLayout>
            }
          />
          <Route
            path="/meeseva/*"
            element={
              <MeeSevaLayout>
                <MeeSevaDashboard />
              </MeeSevaLayout>
            }
          />
          <Route
            path="/enterprise"
            element={
              <EnterpriseLayout>
                <EnterpriseDashboard />
              </EnterpriseLayout>
            }
          />
          <Route
            path="/enterprise/my-appointments"
            element={
              <EnterpriseLayout>
                <EnterpriseMyAppointments />
              </EnterpriseLayout>
            }
          />
          <Route
            path="/enterprise/fertilizers"
            element={
              <EnterpriseLayout>
                <EnterpriseFertilizerDealer />
              </EnterpriseLayout>
            }
          />
          <Route
            path="/admin/*"
            element={
              <AdminLayout>
                <AdminDashboard />
              </AdminLayout>
            }
          />
        </Routes>
        <GlobalVoiceAssistant />
      </div>
    </BrowserRouter>
  );
}

export default App;
