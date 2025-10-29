import Link from "next/link";
import React from "react";

const NavigationBar = () => {
  return (
    <>
      <nav className="bg-gray-300 w-full">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4 sm:py-6">
            {/* Logo/Brand */}
            <div className="flex-shrink-0">
              <Link href="/">
                <h1 className="font-bold text-lg sm:text-xl md:text-2xl cursor-pointer hover:text-gray-700 transition-colors">
                  SpendTrack
                </h1>
              </Link>
            </div>

            {/* Navigation Link */}
            <div>
              <Link
                href="/analysis"
                className="text-green-700 font-semibold text-sm sm:text-base md:text-lg cursor-pointer hover:text-green-800 transition-colors px-3 py-2 rounded-md hover:bg-gray-200"
              >
                Analysis
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default NavigationBar;
