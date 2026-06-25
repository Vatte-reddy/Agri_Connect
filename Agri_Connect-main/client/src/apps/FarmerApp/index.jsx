import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Mandi from "./pages/Mandi";
import SmartSelling from "./pages/SmartSelling";
import AIAssistant from "./pages/AIAssistant";
import Community from "./pages/Community";
import SoilTestingLabs from "./pages/SoilTestingLabs";
import SeedTestingCenters from "./pages/SeedTestingCenters";
import KVKCenters from "./pages/KVKCenters";
import FertilizerDealers from "./pages/FertilizerDealers";
import ColdStorages from "./pages/ColdStorages";
import MyCrops from "./pages/MyCrops";
import MyAppointments from "./pages/MyAppointments";
import MyNotes from "./pages/MyNotes";

export default function FarmerApp() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="mandi" element={<Mandi />} />
        <Route path="smart-selling" element={<SmartSelling />} />
        <Route path="my-crops" element={<MyCrops />} />
        <Route path="my-appointments" element={<MyAppointments />} />
        <Route path="my-notes" element={<MyNotes />} />
        <Route path="community" element={<Community />} />
        <Route path="soil-testing" element={<SoilTestingLabs />} />
        <Route path="seed-testing" element={<SeedTestingCenters />} />
        <Route path="kvk" element={<KVKCenters />} />
        <Route path="fertilizer-dealers" element={<FertilizerDealers />} />
        <Route path="cold-storages" element={<ColdStorages />} />
        <Route path="ai/:module" element={<AIAssistant />} />
      </Route>
    </Routes>
  );
}
