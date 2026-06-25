import { Link } from "react-router-dom";
import {
  Leaf,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="bg-agri-green p-2 rounded-xl text-white shadow-sm">
                <Leaf className="w-5 h-5" />
              </div>
              <span className="text-xl font-black tracking-tight text-gray-900">
                AGRI
              </span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed max-w-xs">
              Empowering farmers with digital tools for a sustainable and
              prosperous agricultural future. Direct markets, smart insights,
              and a thriving community.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 hover:text-agri-green hover:bg-agri-light transition"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 hover:text-agri-green hover:bg-agri-light transition"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 hover:text-agri-green hover:bg-agri-light transition"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-6 uppercase text-sm tracking-wider">
              Platform
            </h4>
            <ul className="space-y-4">
              <li>
                <Link
                  to="/farmer/dashboard"
                  className="text-sm text-gray-500 hover:text-agri-green transition"
                >
                  Farmer Dashboard
                </Link>
              </li>
              <li>
                <Link
                  to="/farmer/smart-selling"
                  className="text-sm text-gray-500 hover:text-agri-green transition"
                >
                  Crop Marketplace
                </Link>
              </li>
              <li>
                <Link
                  to="/farmer/mandi"
                  className="text-sm text-gray-500 hover:text-agri-green transition"
                >
                  Mandi Live Prices
                </Link>
              </li>
              <li>
                <Link
                  to="/"
                  className="text-sm text-gray-500 hover:text-agri-green transition"
                >
                  Equipment Rental
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-6 uppercase text-sm tracking-wider">
              Resources
            </h4>
            <ul className="space-y-4">
              <li>
                <Link
                  to="/"
                  className="text-sm text-gray-500 hover:text-agri-green transition"
                >
                  Govt Schemes
                </Link>
              </li>
              <li>
                <Link
                  to="/"
                  className="text-sm text-gray-500 hover:text-agri-green transition"
                >
                  Pest & Disease Detection
                </Link>
              </li>
              <li>
                <Link
                  to="/"
                  className="text-sm text-gray-500 hover:text-agri-green transition"
                >
                  Weather Insights
                </Link>
              </li>
              <li>
                <Link
                  to="/farmer/community"
                  className="text-sm text-gray-500 hover:text-agri-green transition"
                >
                  Community Forum
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-6 uppercase text-sm tracking-wider">
              Get in Touch
            </h4>
            <ul className="space-y-4">
              <li className="flex gap-3 text-sm text-gray-500 items-center">
                <Mail className="w-4 h-4 text-agri-green flex-shrink-0" />
                <span>agriconnect@gmail.com</span>
              </li>
              <li className="flex gap-3 text-sm text-gray-500 items-center">
                <Phone className="w-4 h-4 text-agri-green flex-shrink-0" />
                <span>+91 9182370895</span>
              </li>
              <li className="flex gap-3 text-sm text-gray-500 items-start">
                <MapPin className="w-4 h-4 text-agri-green flex-shrink-0 mt-0.5" />
                <span>Hyderabad, Telangana</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-400 italic">
            © 2026 AGRI Development Platform. Supporting our Annadata.
          </p>
          <div className="flex gap-6">
            <a
              href="#"
              className="text-xs text-gray-400 hover:text-gray-900 transition"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-xs text-gray-400 hover:text-gray-900 transition"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
