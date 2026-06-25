import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  TrendingUp,
  Search,
  Store,
  CloudRain,
  Key,
  Users,
  CheckCircle,
} from "lucide-react";

export default function Home() {
  const navigate = useNavigate();
  const isLoggedIn = !!localStorage.getItem("token");

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative w-full overflow-hidden bg-gray-900 border-b-8 border-agri-green">
        <div className="absolute inset-0">
          <img
            src="/hero-farmer.png"
            alt="Farmer in field"
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/60 to-transparent"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32 flex flex-col items-center justify-center text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 backdrop-blur-md mb-6 text-sm text-green-400 font-medium">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
            Platform For Farmers
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-7xl font-black text-white tracking-tight mb-6 max-w-4xl leading-tight">
            Empowering Farmers with <br />
            <span className="text-agri-green drop-shadow-[0_0_15px_rgba(0,177,79,0.5)]">
              Digital Intelligence
            </span>
          </h1>

          <p className="text-lg md:text-xl text-gray-300 max-w-2xl mb-10 font-medium leading-relaxed">
            AGRI is an all-in-one platform providing real-time weather, direct
            market access, AI-driven disease detection, and a supportive
            community for India's farmers.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-20 w-full sm:w-auto">
            {!isLoggedIn && (
              <button
                onClick={() => navigate("/farmer/dashboard")}
                className="flex items-center justify-center gap-2 bg-agri-green text-white px-8 py-3.5 rounded-full font-bold text-lg hover:bg-agri-dark shadow-[0_8px_20px_rgb(0,177,79,0.3)] transition-all transform hover:-translate-y-1"
              >
                Get Started Now <ArrowRight className="w-5 h-5" />
              </button>
            )}
            <button
              onClick={() => navigate("/farmer/ai/govt-schemes")}
              className="flex items-center justify-center gap-2 bg-white/10 text-white border border-white/20 px-8 py-3.5 rounded-full font-bold text-lg hover:bg-white/20 backdrop-blur-md transition-all"
            >
              Explore Schemes
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 w-full max-w-5xl border-t border-white/10 pt-10">
            <div className="text-center">
              <h3 className="text-3xl font-black text-white mb-1">10k+</h3>
              <p className="text-gray-400 text-sm font-medium">
                Active Farmers
              </p>
            </div>
            <div className="text-center">
              <h3 className="text-3xl font-black text-white mb-1">₹50Cr+</h3>
              <p className="text-gray-400 text-sm font-medium">Value Sold</p>
            </div>
            <div className="text-center">
              <h3 className="text-3xl font-black text-white mb-1">15+</h3>
              <p className="text-gray-400 text-sm font-medium">
                States Covered
              </p>
            </div>
            <div className="text-center">
              <h3 className="text-3xl font-black text-white mb-1">24/7</h3>
              <p className="text-gray-400 text-sm font-medium">
                Expert Support
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-gray-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-black text-gray-900 mb-4 tracking-tight">
              Unlock 25+ Advantages to Boost Farm Productivity
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto font-medium">
              We encourage farmers to use digital tools to achieve the highest
              possible profits from their farms. Boost your profitability by up
              to 30%.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard
              icon={<Search className="w-6 h-6 text-green-500" />}
              iconBg="bg-green-50"
              title="Soil Testing Laboratories"
              description="Locate nearby Government Soil Testing Centers to analyze your soil's health and get crop fertility recommendations."
              link="/farmer/soil-testing"
            />
            <FeatureCard
              icon={<Store className="w-6 h-6 text-blue-500" />}
              iconBg="bg-blue-50"
              title="Seed Testing Centers"
              description="Find official Government Seed Testing Laboratories to ensure the quality and germination standards of your seeds."
              link="/farmer/seed-testing"
            />
            <FeatureCard
              icon={<Users className="w-6 h-6 text-orange-500" />}
              iconBg="bg-orange-50"
              title="Krishi Vigyan Kendras (KVK)"
              description="Connect with your nearby KVK Centers for scientific advice, new technologies, and capacity-building programs."
              link="/farmer/kvk"
            />
            <FeatureCard
              icon={<CloudRain className="w-6 h-6 text-cyan-500" />}
              iconBg="bg-cyan-50"
              title="Verified Cold Storages"
              description="Locate nearby Cold Storage units to safely store your harvest and protect it from post-harvest losses while waiting for better market prices."
              link="/farmer/cold-storages"
            />
            <FeatureCard
              icon={<Key className="w-6 h-6 text-yellow-500" />}
              iconBg="bg-yellow-50"
              title="Fertilizer Dealers"
              description="Find certified and authorized Government Fertilizer Dealers near your location to ensure genuine agricultural inputs."
              link="/farmer/fertilizer-dealers"
            />
            <FeatureCard
              icon={<TrendingUp className="w-6 h-6 text-purple-500" />}
              iconBg="bg-purple-50"
              title="Daily Mandi Advisory & AI Insights"
              description="Track daily Pan India mandi prices and commodity rates alongside actionable AI-driven data intelligence for better market strategies."
              link="/farmer/mandi"
            />
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="flex-1">
              <h2 className="text-3xl xl:text-4xl font-black text-gray-900 mb-2 tracking-tight">
                Secure & Trusted by the <br />
                <span className="text-agri-green">Government Records</span>
              </h2>
              <p className="text-gray-500 mb-8 mt-6 leading-relaxed font-medium">
                We integrate directly with official land record databases to
                verify farmer status. Your data is secured with bank-grade
                encryption and Aadhaar validation.
              </p>

              <ul className="space-y-4">
                {[
                  "Automated Land Record Matching",
                  "Secure Mobile OTP Sign-in",
                  "Aadhaar-linked Profiles",
                  "Transparent Transaction Ledger",
                ].map((item, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-3 font-medium text-gray-700"
                  >
                    <CheckCircle className="w-5 h-5 text-agri-green shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex-1 w-full max-w-md lg:max-w-none">
              <div className="bg-white rounded-3xl p-8 shadow-[0_20px_50px_rgba(0,0,0,0.06)] border border-gray-100">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center border border-blue-100">
                    <div className="w-6 h-6 text-blue-600">🏛️</div>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">
                      Government Integration
                    </h4>
                    <p className="text-sm text-gray-500 font-medium tracking-wide text-xs uppercase">
                      Verifying connection...
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="h-4 bg-gray-100 rounded-full w-3/4 animate-pulse"></div>
                  <div className="h-4 bg-gray-100 rounded-full w-full animate-pulse"></div>
                  <div className="h-4 bg-gray-100 rounded-full w-5/6 animate-pulse"></div>
                </div>

                <div className="mt-8 pt-8 border-t border-gray-100 flex justify-center">
                  <div className="inline-flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-widest">
                    <span className="w-2 h-2 rounded-full bg-agri-green"></span>
                    Secured by 256-bit AES Encryption
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-agri-green py-24 border-t border-agri-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-black text-white mb-6 tracking-tight">
            Ready to Transform Your Farm?
          </h2>
          <p className="text-white/80 text-lg mb-10 max-w-2xl mx-auto font-medium">
            Join thousands of successful farmers who are using AGRI to grow
            smarter, sell faster, and thrive in the modern economy.
          </p>
          {!isLoggedIn && (
            <button
              onClick={() => navigate("/farmer/dashboard")}
              className="bg-white text-agri-green px-8 py-4 rounded-full font-black text-lg hover:bg-gray-50 shadow-xl transition-all transform hover:-translate-y-1 flex items-center gap-2 mx-auto"
            >
              Get Started for Free <ArrowRight className="w-5 h-5" />
            </button>
          )}
          <p className="text-white/60 text-sm mt-6 font-medium">
            Available in English, Hindi, Telugu, and 5 more languages.
          </p>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon, iconBg, title, description, link }) {
  return (
    <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 group hover:-translate-y-1">
      <div
        translate="no"
        className={`w-14 h-14 ${iconBg} rounded-2xl flex items-center justify-center mb-6 border border-gray-50 group-hover:scale-110 transition-transform notranslate`}
      >
        {icon}
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
      <p className="text-gray-500 font-medium leading-relaxed mb-6">
        {description}
      </p>
      <Link
        to={link || "#"}
        className="inline-flex items-center gap-1 text-sm font-bold text-agri-green hover:text-agri-dark transition-colors"
      >
        Learn more <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  );
}
