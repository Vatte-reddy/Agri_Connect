import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Leaf,
  Compass,
  LayoutGrid,
  TrendingUp,
  Sprout,
  Users,
  Box,
} from "lucide-react";
import ProfileDropdown from "../../../components/ProfileDropdown";
import LanguageSwitcher from "../../../components/LanguageSwitcher";

export default function Header() {
  const location = useLocation();
  const navigate = useNavigate();
  const isLoggedIn = !!localStorage.getItem("token");

  const navItems = [
    { name: "Home", path: "/farmer", icon: Compass },
    { name: "Dashboard", path: "/farmer/dashboard", icon: LayoutGrid },
    { name: "Mandi", path: "/farmer/mandi", icon: TrendingUp },
    { name: "Smart Selling", path: "/farmer/smart-selling", icon: Sprout },
    { name: "My Crops", path: "/farmer/my-crops", icon: Box },
    { name: "Community", path: "/farmer/community", icon: Users },
  ];

  return (
    <header className="bg-white/90 backdrop-blur-md border-b border-gray-100 fixed top-0 w-full z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link
            to="/"
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <div className="bg-agri-green p-2 rounded-xl text-white shadow-sm">
              <Leaf className="w-6 h-6" />
            </div>
            <span className="text-2xl font-black tracking-tight text-agri-green">
              AGRI
            </span>
          </Link>

          <nav className="hidden md:flex space-x-8 items-center">
            {navItems.map((item) => {
              const isActive =
                location.pathname === item.path ||
                (item.path !== "/farmer" &&
                  location.pathname.startsWith(item.path));
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`flex items-center gap-2 text-sm font-semibold transition-colors duration-200 ${
                    isActive
                      ? "text-agri-green"
                      : "text-gray-500 hover:text-agri-green"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.name}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-4">
            <LanguageSwitcher />
            {!isLoggedIn && (
              <button
                onClick={() => navigate("/farmer/dashboard")}
                className="bg-agri-green text-white px-6 py-2.5 rounded-full font-bold hover:bg-agri-dark shadow-[0_8px_16px_rgb(0,177,79,0.25)] hover:shadow-[0_4px_10px_rgb(0,177,79,0.2)] transition-all transform hover:-translate-y-0.5"
              >
                Get Started
              </button>
            )}
            <ProfileDropdown />
          </div>
        </div>
      </div>
    </header>
  );
}
