import React, { useState } from "react";
import ProfileDropdown from "../../components/ProfileDropdown";
import LanguageSwitcher from "../../components/LanguageSwitcher";
import {
  MapPin,
  Battery,
  Zap,
  AlertTriangle,
  Activity,
  Navigation,
  ShieldCheck,
} from "lucide-react";

export default function AdminDashboard() {
  const [drones, setDrones] = useState([
    {
      id: "AQ-883",
      status: "EN_ROUTE_DELIVERY",
      coord: "17.3850°, 78.4867° (ALT:400ft)",
      battery: 76,
      city: "Hyderabad Sector",
    },
    {
      id: "AQ-214",
      status: "EN_ROUTE_PICKUP",
      coord: "17.8831°, 78.1129° (ALT:300ft)",
      battery: 54,
      city: "Warangal Hub",
    },
    {
      id: "AQ-109",
      status: "CHARGING",
      coord: "MeeSeva Hub #49 (Docked)",
      battery: 100,
      city: "Nizamabad Sector",
    },
    {
      id: "AQ-552",
      status: "EN_ROUTE_DELIVERY",
      coord: "16.5062°, 80.6480° (ALT:500ft)",
      battery: 82,
      city: "Vijayawada Hub",
    },
    {
      id: "AQ-901",
      status: "EMERGENCY_HALT",
      coord: "17.6868°, 83.2185° (GROUNDED)",
      battery: 12,
      city: "Visakhapatnam Sector",
    },
  ]);

  const toggleDroneStatus = (id, currentStatus) => {
    setDrones(
      drones.map((d) => {
        if (d.id === id) {
          if (currentStatus === "CHARGING") {
            alert(`Drone ${id} deployed to nearest active collection hub!`);
            return {
              ...d,
              status: "EN_ROUTE_PICKUP",
              coord: "System Dispatching...",
            };
          } else {
            alert(
              `CRITICAL ALERT: Drone ${id} commanded to emergency halt and land!`,
            );
            return { ...d, status: "EMERGENCY_HALT", coord: "LANDING..." };
          }
        }
        return d;
      }),
    );
  };

  const verifyPayment = () => {
    alert(
      "Payment dispute #4 has been manually reviewed and funds transferred back to the consumer.",
    );
  };

  return (
    <div className="min-h-screen bg-[#050B14] text-white p-4 sm:p-8 font-sans selection:bg-blue-500/30">
      {/* Dynamic Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-blue-900/20 blur-[120px]"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-[600px] h-[600px] rounded-full bg-teal-900/10 blur-[150px]"></div>
        <div className="absolute top-[40%] left-[20%] w-[300px] h-[300px] rounded-full bg-indigo-900/10 blur-[100px]"></div>
      </div>

      <div className="relative z-10">
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-gray-800/80 pb-6 mb-8 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 mb-3 text-xs text-blue-400 font-bold uppercase tracking-widest">
              <ShieldCheck className="w-3 h-3" /> Secure Connection
            </div>
            <h1 className="text-3xl md:text-4xl font-black tracking-tight flex items-center gap-3 text-white">
              System Operations Center
            </h1>
            <p className="text-gray-400 mt-2 font-mono text-sm tracking-wide">
              GLOBAL ADMIN CONTROL & TELEMETRY
            </p>
          </div>
          <div className="flex items-center gap-4 border border-gray-700/80 rounded-full pr-1 pl-4 py-1 bg-gray-900/80 shadow-lg backdrop-blur-md">
            <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse shadow-[0_0_12px_#22c55e]"></div>
            <span className="font-bold text-sm tracking-widest text-gray-200 hidden sm:inline">
              ALL SYSTEMS NOMINAL
            </span>
            <div className="bg-white/10 rounded-full flex items-center gap-2">
              <LanguageSwitcher />
              <ProfileDropdown />
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10 w-full max-w-7xl mx-auto">
          <div className="bg-gray-900/60 p-8 rounded-3xl border border-gray-800 shadow-xl backdrop-blur-sm relative overflow-hidden group">
            <div className="absolute right-0 top-0 w-32 h-32 bg-green-500/10 rounded-full blur-3xl group-hover:bg-green-500/20 transition-all duration-500"></div>
            <h3 className="text-gray-400 font-bold text-xs tracking-widest mb-4 flex items-center gap-2">
              <Activity className="w-4 h-4 text-green-400" /> PAYMENT VOLUME
              (24H)
            </h3>
            <div className="text-4xl sm:text-5xl font-black text-white font-mono tracking-tight group-hover:scale-[1.02] transition-transform origin-left">
              ₹4.2M
            </div>
            <div className="text-xs text-green-400 mt-4 font-bold flex items-center gap-1 bg-green-500/10 w-max px-3 py-1.5 rounded-full border border-green-500/20">
              ↑ +12.5% Growth
            </div>
          </div>

          <div className="bg-gray-900/60 p-8 rounded-3xl border border-gray-800 shadow-xl backdrop-blur-sm relative overflow-hidden group">
            <div className="absolute right-0 top-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl group-hover:bg-blue-500/20 transition-all duration-500"></div>
            <h3 className="text-gray-400 font-bold text-xs tracking-widest mb-4 flex items-center gap-2">
              <Navigation className="w-4 h-4 text-blue-400" /> AUTONOMOUS FLEET
            </h3>
            <div className="text-4xl sm:text-5xl font-black text-white font-mono tracking-tight group-hover:scale-[1.02] transition-transform origin-left">
              14 <span className="text-2xl text-gray-600">/ 20</span>
            </div>
            <div className="text-xs text-blue-400 mt-4 font-bold flex items-center gap-2 bg-blue-500/10 w-max px-3 py-1.5 rounded-full border border-blue-500/20">
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-ping"></div>{" "}
              Airborne
            </div>
          </div>

          <div className="bg-red-950/30 p-8 rounded-3xl border border-red-900/40 shadow-xl backdrop-blur-sm relative overflow-hidden group">
            <div className="absolute -right-4 -top-4 w-40 h-40 bg-red-500/10 rounded-full blur-3xl group-hover:bg-red-500/20 transition-all duration-500"></div>
            <h3 className="text-red-400 font-bold text-xs tracking-widest mb-4 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" /> ACTIVE DISPUTES
            </h3>
            <div className="text-4xl sm:text-5xl font-black text-white font-mono tracking-tight group-hover:scale-[1.02] transition-transform origin-left">
              4
            </div>
            <button
              onClick={verifyPayment}
              className="text-xs font-bold text-white mt-4 bg-red-600 hover:bg-red-500 px-4 py-2.5 rounded-xl transition shadow-[0_0_15px_rgba(220,38,38,0.4)] w-full flex items-center justify-between group/btn"
            >
              RESOLVE NOW{" "}
              <span className="group-hover/btn:translate-x-1 transition-transform">
                →
              </span>
            </button>
          </div>
        </div>

        <div className="bg-gray-900/60 border border-gray-800 rounded-3xl overflow-hidden shadow-2xl max-w-7xl mx-auto backdrop-blur-md">
          <div className="p-6 lg:p-8 bg-gray-900/40 border-b border-gray-800/80 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h2 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
                Live AntiGravity Fleet Routing
              </h2>
              <p className="text-sm font-mono text-gray-400 mt-1">
                Autonomous Aerial Network Status
              </p>
            </div>
            <div className="flex gap-3">
              <span className="text-xs bg-gray-800 text-gray-300 px-4 py-2 rounded-xl border border-gray-700 font-mono flex items-center gap-2">
                <Zap className="w-3 h-3 text-yellow-500" /> POWER GRID OK
              </span>
              <span className="text-xs bg-blue-500/10 text-blue-400 px-4 py-2 rounded-xl border border-blue-500/30 font-mono flex items-center gap-2 shadow-[0_0_10px_rgba(59,130,246,0.1)]">
                <Activity className="w-3 h-3" /> SOCKET: CONNECTED
              </span>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-950/50 text-gray-500 text-xs font-bold tracking-widest border-b border-gray-800/50">
                  <th className="p-6 py-5 whitespace-nowrap">
                    UNIT ID & LOCATION
                  </th>
                  <th className="p-6 py-5 whitespace-nowrap">MISSION STATUS</th>
                  <th className="p-6 py-5 whitespace-nowrap">LIVE TELEMETRY</th>
                  <th className="p-6 py-5 whitespace-nowrap">RESERVE</th>
                  <th className="p-6 py-5 whitespace-nowrap text-center">
                    OVERRIDE
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800/50 font-mono text-sm">
                {drones.map((drone) => (
                  <tr
                    key={drone.id}
                    className="hover:bg-gray-800/40 transition duration-300 group"
                  >
                    <td className="p-6">
                      <div
                        className={`font-black tracking-wider text-base mb-1 ${drone.status === "EMERGENCY_HALT" ? "text-red-500 line-through" : drone.status === "CHARGING" ? "text-gray-500" : "text-blue-400"}`}
                      >
                        #{drone.id}
                      </div>
                      <div className="flex items-center gap-1.5 text-xs font-sans text-gray-400 font-medium">
                        <MapPin
                          className={`w-3.5 h-3.5 ${drone.status === "EMERGENCY_HALT" ? "text-red-500/70" : "text-green-500/70"}`}
                        />
                        {drone.city}
                      </div>
                    </td>
                    <td className="p-6">
                      <span
                        className={`px-3.5 py-1.5 rounded-lg text-[11px] uppercase tracking-widest font-bold border shadow-md inline-flex items-center gap-1.5 ${
                          drone.status.includes("DELIVERY")
                            ? "bg-blue-950/60 text-blue-400 border-blue-800/60"
                            : drone.status.includes("PICKUP")
                              ? "bg-amber-950/60 text-amber-400 border-amber-800/60"
                              : drone.status === "EMERGENCY_HALT"
                                ? "bg-red-950/60 text-red-500 border-red-800/60 animate-pulse"
                                : "bg-gray-800 text-gray-400 border-gray-700"
                        }`}
                      >
                        {drone.status.includes("DELIVERY") && (
                          <Navigation className="w-3 h-3" />
                        )}
                        {drone.status.includes("PICKUP") && (
                          <Activity className="w-3 h-3" />
                        )}
                        {drone.status === "CHARGING" && (
                          <Zap className="w-3 h-3" />
                        )}
                        {drone.status === "EMERGENCY_HALT" && (
                          <AlertTriangle className="w-3 h-3" />
                        )}
                        {drone.status.replace(/_/g, " ")}
                      </span>
                    </td>
                    <td
                      className={`p-6 text-sm tracking-wide ${drone.status === "EMERGENCY_HALT" ? "text-red-500/80" : "text-gray-300"}`}
                    >
                      {drone.coord}
                    </td>
                    <td className="p-6">
                      <div className="flex items-center gap-3">
                        <Battery
                          className={`w-4 h-4 ${drone.battery > 70 ? "text-green-500" : drone.battery > 30 ? "text-yellow-500" : "text-red-500"}`}
                        />
                        <div className="w-24 h-2 bg-gray-900 rounded-full overflow-hidden flex border border-gray-800/80 shadow-inner">
                          <div
                            className={`h-full transition-all duration-1000 ${drone.battery > 70 ? "bg-green-500 shadow-[0_0_10px_#22c55e]" : drone.battery > 30 ? "bg-yellow-500" : "bg-red-500 shadow-[0_0_10px_#ef4444]"}`}
                            style={{ width: `${drone.battery}%` }}
                          ></div>
                        </div>
                        <span
                          className={`font-bold text-xs ${drone.battery > 70 ? "text-green-500" : drone.battery > 30 ? "text-yellow-500" : "text-red-500"}`}
                        >
                          {drone.battery}%
                        </span>
                      </div>
                    </td>
                    <td className="p-6 text-center">
                      {drone.status !== "EMERGENCY_HALT" ? (
                        <button
                          onClick={() =>
                            toggleDroneStatus(drone.id, drone.status)
                          }
                          className={`text-[11px] tracking-widest px-5 py-2.5 rounded-xl font-bold transition-all shadow-lg ${
                            drone.status === "CHARGING"
                              ? "bg-blue-900/30 text-blue-400 border border-blue-700/50 hover:bg-blue-600 hover:text-white hover:border-blue-500"
                              : "bg-red-900/20 text-red-500 border border-red-900/60 hover:bg-red-600 hover:text-white hover:border-red-500 hover:shadow-[0_0_15px_rgba(220,38,38,0.5)]"
                          }`}
                        >
                          {drone.status === "CHARGING" ? "DISPATCH" : "HALT"}
                        </button>
                      ) : (
                        <span className="text-red-600 text-[11px] tracking-widest font-bold border border-red-900/50 px-4 py-2.5 bg-red-950/40 rounded-xl relative overflow-hidden inline-block group">
                          <span className="relative z-10">GROUNDED</span>
                          <div className="absolute inset-0 bg-red-500/10 w-full h-full animate-[ping_2s_infinite]"></div>
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
