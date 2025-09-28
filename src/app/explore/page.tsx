"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

export default function ExplorePage() {
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);

  // Demo user data (in a real app, this would come from auth context)
  const user = {
    username: "demo_user",
    name: "Demo User",
    email: "demo@rangmanch.com"
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = () => {
      if (showProfileDropdown) {
        setShowProfileDropdown(false);
      }
    };

    if (showProfileDropdown) {
      document.addEventListener('click', handleClickOutside);
    }

    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, [showProfileDropdown]);
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <nav className="fixed top-0 z-50 w-full bg-black/80 backdrop-blur-md border-b border-gray-800">
        <div className="relative flex items-center justify-between px-4 py-3">
          <Link href="/" className="text-2xl font-bold text-white">
            Rang<span className="text-pink-500">Manch</span>
          </Link>
          
          {/* Center Navigation Buttons - Absolutely positioned to center */}
          <div className="absolute left-1/2 transform -translate-x-1/2 flex items-center space-x-6">
            <Link
              href="/explore"
              className="flex items-center space-x-1 text-pink-500 font-semibold"
            >
              <span>Explore</span>
            </Link>
            <Link
              href="/feed"
              className="flex items-center space-x-1 text-gray-300 hover:text-white transition-colors"
            >
              <span>Feed</span>
            </Link>
          </div>
          
          <div className="flex items-center space-x-4">
            <Link
              href="/upload"
              className="flex items-center space-x-2 rounded-lg bg-pink-500 px-4 py-2 text-white hover:bg-pink-600"
            >
              <span>Upload</span>
            </Link>
            
            {/* Profile Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowProfileDropdown(!showProfileDropdown)}
                className="h-8 w-8 rounded-full bg-pink-500 flex items-center justify-center text-white font-bold hover:bg-pink-600 transition-colors"
              >
                {user?.username?.[0]?.toUpperCase() || "U"}
              </button>
              
              {showProfileDropdown && (
                <div className="absolute right-0 mt-2 w-48 bg-gray-900 border border-gray-700 rounded-lg shadow-lg z-50">
                  <div className="py-2">
                    <div className="px-4 py-2 border-b border-gray-700">
                      <p className="font-semibold text-white">{user?.name || "User"}</p>
                      <p className="text-sm text-gray-400">@{user?.username || "user"}</p>
                    </div>
                    
                    <Link
                      href="/profile"
                      className="block px-4 py-2 text-gray-300 hover:text-white hover:bg-gray-800 transition-colors"
                      onClick={() => setShowProfileDropdown(false)}
                    >
                      View Profile
                    </Link>
                    
                    <Link
                      href="/upload"
                      className="block px-4 py-2 text-gray-300 hover:text-white hover:bg-gray-800 transition-colors"
                      onClick={() => setShowProfileDropdown(false)}
                    >
                      Upload Video
                    </Link>
                    
                    <button className="block w-full text-left px-4 py-2 text-gray-300 hover:text-white hover:bg-gray-800 transition-colors">
                      Settings
                    </button>
                    
                    <hr className="border-gray-700 my-1" />
                    
                    <Link
                      href="/auth/signin"
                      className="block px-4 py-2 text-red-400 hover:text-red-300 hover:bg-gray-800 transition-colors"
                      onClick={() => setShowProfileDropdown(false)}
                    >
                      Sign Out
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Explore Content */}
      <main className="pt-16">
        <div className="mx-auto max-w-4xl px-4">
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <h1 className="text-3xl font-bold mb-4">Explore</h1>
            <p className="text-gray-400 mb-8">
              Discover trending videos and creators
            </p>
            
            {/* Placeholder content */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
              <div className="bg-gray-900 rounded-lg p-6 text-center">
                <div className="text-4xl mb-4">🔥</div>
                <h3 className="text-xl font-semibold mb-2">Trending</h3>
                <p className="text-gray-400">Hot videos right now</p>
              </div>
              
              <div className="bg-gray-900 rounded-lg p-6 text-center">
                <div className="text-4xl mb-4">⭐</div>
                <h3 className="text-xl font-semibold mb-2">Featured</h3>
                <p className="text-gray-400">Handpicked content</p>
              </div>
              
              <div className="bg-gray-900 rounded-lg p-6 text-center">
                <div className="text-4xl mb-4">🎭</div>
                <h3 className="text-xl font-semibold mb-2">Categories</h3>
                <p className="text-gray-400">Browse by genre</p>
              </div>
            </div>
            
            <div className="mt-12">
              <Link
                href="/feed"
                className="rounded-lg bg-pink-500 px-6 py-3 font-semibold text-white hover:bg-pink-600 inline-block"
              >
                Back to Feed
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}