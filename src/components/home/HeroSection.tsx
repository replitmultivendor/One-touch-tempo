import React from "react";
import { Globe, Zap, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeroSectionProps {
  title?: string;
  subtitle1?: string;
  subtitle2?: string;
  startShoppingButtonText?: string;
  meetSellersButtonText?: string;
}

const HeroSection = ({
  title = "متجر لمسة واحدة",
  subtitle1 = "اكتشف عالماً من المنتجات الفاخرة من أفضل البائعين العرب",
  subtitle2 = "تسوق بثقة وأناقة مع ضمان الجودة والأصالة",
  startShoppingButtonText = "ابدأ التسوق الآن",
  meetSellersButtonText = "تعرف على البائعين",
}: HeroSectionProps) => {
  return (
    <div className="bg-black text-white min-h-[80vh] flex flex-col items-center justify-center px-4 py-16 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-10 left-10 w-20 h-20 bg-pink-500/20 rounded-full blur-xl"></div>
      <div className="absolute bottom-20 right-10 w-32 h-32 bg-blue-500/20 rounded-full blur-xl"></div>
      <div className="absolute top-40 right-20 w-16 h-16 bg-yellow-500/20 rounded-full blur-lg"></div>

      {/* Shield icon */}
      <div className="mb-8 bg-black/30 backdrop-blur-sm p-4 rounded-full border border-gray-800">
        <div className="w-16 h-16 flex items-center justify-center">
          <svg
            className="w-12 h-12"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M12 22C12 22 20 18 20 12V5L12 2L4 5V12C4 18 12 22 12 22Z"
              stroke="#FFD700"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>

      {/* Tagline with colorful gradient */}
      <div className="text-center mb-8">
        <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-500 via-purple-500 to-yellow-500 bg-clip-text text-transparent">
          {title}
        </h1>
        <div className="text-4xl font-bold mb-2 bg-gradient-to-r from-cyan-400 via-pink-500 to-yellow-400 bg-clip-text text-transparent">
          واحدة
        </div>
      </div>

      {/* Subtitles */}
      <div className="text-center mb-12 max-w-2xl">
        <p className="text-lg mb-2 text-right" dir="rtl">
          {subtitle1}
        </p>
        <p className="text-lg text-right" dir="rtl">
          {subtitle2}
        </p>
      </div>

      {/* CTA Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md">
        <Button
          className="flex-1 bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-600 hover:to-amber-700 text-black font-bold py-6 rounded-xl text-lg"
          dir="rtl"
        >
          <Globe className="ml-2 h-5 w-5" />
          {startShoppingButtonText}
        </Button>

        <Button
          variant="outline"
          className="flex-1 border-2 border-purple-500 text-white hover:bg-purple-500/20 py-6 rounded-xl text-lg"
          dir="rtl"
        >
          <Users className="ml-2 h-5 w-5" />
          {meetSellersButtonText}
        </Button>
      </div>

      {/* Floating sparkle elements */}
      <div className="absolute top-1/4 left-1/4 text-pink-500 animate-pulse">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
            fill="currentColor"
          />
        </svg>
      </div>
      <div className="absolute top-3/4 right-1/4 text-cyan-500 animate-pulse delay-300">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
            fill="currentColor"
          />
        </svg>
      </div>

      {/* Power icon in bottom right */}
      <div className="absolute bottom-8 right-8 bg-black/30 backdrop-blur-sm p-3 rounded-full border border-gray-800">
        <Zap className="h-6 w-6 text-cyan-400" />
      </div>
    </div>
  );
};

export default HeroSection;
