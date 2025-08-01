import React from "react";
import { Home, Package, Search, ShoppingCart, User } from "lucide-react";

interface BottomNavigationProps {
  activeTab?: string;
  onTabChange?: (tab: string) => void;
}

const BottomNavigation = ({
  activeTab = "home",
  onTabChange = () => {},
}: BottomNavigationProps) => {
  const tabs = [
    {
      id: "account",
      icon: User,
      label: "تسجيل الدخول",
      emoji: "👤",
    },
    {
      id: "cart",
      icon: ShoppingCart,
      label: "السلة",
      emoji: "🛒",
    },
    {
      id: "search",
      icon: Search,
      label: "البحث",
      emoji: "🔍",
    },
    {
      id: "products",
      icon: Package,
      label: "المنتجات",
      emoji: "📦",
    },
    {
      id: "home",
      icon: Home,
      label: "الرئيسية",
      emoji: "🏠",
    },
  ];

  return (
    <div className="bg-black min-h-[70px]">
      <nav className="fixed bottom-0 left-0 right-0 bg-black/80 backdrop-blur-md border-t border-gray-800 flex justify-around py-3">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex flex-col items-center transition-colors ${
              activeTab === tab.id ? "text-amber-400" : "text-gray-400 hover:text-amber-300"
            }`}
          >
            <span className="text-xl mb-1">{tab.emoji}</span>
            <span className="text-xs">{tab.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
};

export default BottomNavigation;