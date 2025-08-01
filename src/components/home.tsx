import React, { useState } from "react";
import { Zap } from "lucide-react";
import HeroSection from "./home/HeroSection";
import Header from "./layout/Header";
import BottomNavigation from "./layout/BottomNavigation";
import { Button } from "./ui/button";

const Home = () => {
  const [activeTab, setActiveTab] = useState("home");

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header Component */}
      <Header />

      {/* Main Content */}
      <main className="pt-24 pb-20">
        <HeroSection />

        {/* Why Choose Us Section */}
        <section className="px-4 py-12 bg-black">
          <h2 className="text-3xl font-bold text-center mb-8 bg-gradient-to-r from-amber-400 via-cyan-400 to-fuchsia-500 bg-clip-text text-transparent">
            لماذا متجر لمسة واحدة؟
          </h2>
          <p className="text-center text-gray-300 mb-8">
            تجربة تسوق متطورة بتقنيات حديثة وخدمة استثنائية
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div className="bg-gray-900/50 backdrop-blur-sm p-6 rounded-xl border border-gray-800 hover:border-cyan-500/50 transition-all">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center mb-4 mx-auto">
                <span className="text-xl">🛍️</span>
              </div>
              <h3 className="text-xl font-semibold text-center mb-2">
                تسوق آمن
              </h3>
              <p className="text-gray-400 text-center">
                ضمان جودة المنتجات وأصالتها مع خدمة عملاء متميزة
              </p>
            </div>

            <div className="bg-gray-900/50 backdrop-blur-sm p-6 rounded-xl border border-gray-800 hover:border-fuchsia-500/50 transition-all">
              <div className="w-12 h-12 bg-gradient-to-br from-fuchsia-400 to-fuchsia-600 rounded-full flex items-center justify-center mb-4 mx-auto">
                <span className="text-xl">👩‍💼</span>
              </div>
              <h3 className="text-xl font-semibold text-center mb-2">
                دعم البائعات
              </h3>
              <p className="text-gray-400 text-center">
                منصة مخصصة لدعم النساء اليمنيات وأصحاب المشاريع الصغيرة
              </p>
            </div>

            <div className="bg-gray-900/50 backdrop-blur-sm p-6 rounded-xl border border-gray-800 hover:border-cyan-500/50 transition-all">
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-cyan-600 rounded-full flex items-center justify-center mb-4 mx-auto">
                <span className="text-xl">🚚</span>
              </div>
              <h3 className="text-xl font-semibold text-center mb-2">
                توصيل سريع
              </h3>
              <p className="text-gray-400 text-center">
                خدمة توصيل موثوقة وسريعة لجميع المناطق
              </p>
            </div>
          </div>
        </section>

        {/* Featured Products Section */}
        <section className="px-4 py-12 bg-gradient-to-b from-black to-gray-900">
          <h2 className="text-3xl font-bold text-center mb-8 bg-gradient-to-r from-cyan-400 via-pink-500 to-yellow-400 bg-clip-text text-transparent">
            المنتجات المميزة
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-6xl mx-auto">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="bg-gray-900/60 backdrop-blur-sm rounded-xl border border-gray-800 overflow-hidden hover:border-amber-500/50 transition-all">
                <div className="aspect-square bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                  <span className="text-4xl">🎁</span>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold mb-2 text-right">منتج مميز {item}</h3>
                  <p className="text-amber-400 font-bold text-right">٢٥٠ ريال</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Bottom Navigation Component */}
      <BottomNavigation activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Quick Action Button */}
      <div className="fixed bottom-20 right-4 z-10">
        <Button className="rounded-full w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 flex items-center justify-center">
          <Zap className="h-6 w-6" />
        </Button>
      </div>
    </div>
  );
};

export default Home;