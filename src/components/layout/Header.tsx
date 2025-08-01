import React from "react";
import { Button } from "@/components/ui/button";

interface HeaderProps {
  showLoginButton?: boolean;
  loginButtonText?: string;
  brandName?: string;
  brandSubtitle?: string;
}

const Header = ({
  showLoginButton = true,
  loginButtonText = "تسجيل الدخول",
  brandName = "متجر لمسة",
  brandSubtitle = "واحدة",
}: HeaderProps) => {
  return (
    <div className="bg-black min-h-[80px]">
      <header className="fixed top-0 left-0 right-0 z-10 flex items-center justify-between p-4 bg-black/80 backdrop-blur-md border-b border-gray-800">
        {/* Login Button - Left Side */}
        <div className="flex items-center justify-start w-full">
          {showLoginButton && (
            <Button
              variant="outline"
              className="bg-amber-400/90 text-black hover:bg-amber-500 border-none px-6 py-2 rounded-full"
            >
              <span className="ml-2">{loginButtonText}</span>
              <span className="mr-1">👑</span>
            </Button>
          )}
        </div>

        {/* Logo Placeholder - Center */}
        <div className="flex items-center justify-center w-full">
          <div className="w-20 h-10 bg-black/50 rounded-lg border border-gray-700 flex items-center justify-center">
            <span className="text-amber-400 text-xl">🛡️</span>
          </div>
        </div>

        {/* Brand Name - Right Side */}
        <div className="flex items-center justify-end w-full text-right">
          <div className="flex flex-col items-end">
            <h1 className="text-xl font-bold bg-gradient-to-r from-amber-400 via-cyan-400 to-fuchsia-500 bg-clip-text text-transparent">
              {brandName}
            </h1>
            <h2 className="text-lg font-bold bg-gradient-to-r from-amber-400 via-cyan-400 to-fuchsia-500 bg-clip-text text-transparent">
              {brandSubtitle}
            </h2>
          </div>
          <div className="ml-2">
            <span className="text-amber-400 text-2xl">👑</span>
          </div>
        </div>
      </header>
    </div>
  );
};

export default Header;