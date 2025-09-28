"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";

interface UserVideo {
  id: string;
  title: string;
  views: number;
  createdAt: string;
}

export default function ProfilePage() {
  const { data: session, status } = useSession();
  const [userVideos, setUserVideos] = useState<UserVideo[]>([]);

  // Fetch user's videos
  useEffect(() => {
    if (status === "authenticated" && session?.user?.id) {
      const fetchUserVideos = async () => {
        try {
          // This would be a real API call to get user's videos
          // For now, we'll use placeholder data
          setUserVideos([
            {
              id: "1",
              title: "My First Video",
              views: 45,
              createdAt: "2 days ago"
            },
            {
              id: "2", 
              title: "Cooking Tutorial",
              views: 89,
              createdAt: "1 week ago"
            }
          ]);
        } catch (error) {
          console.error("Error fetching user videos:", error);
        }
      };
      void fetchUserVideos();
    }
  }, [session, status]);

  if (status === "loading") {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  if (status === "unauthenticated") {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Sign in Required</h2>
          <p className="text-gray-400 mb-6">
            You need to be signed in to view your profile
          </p>
          <Link
            href="/auth/signin"
            className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 rounded-lg font-semibold"
          >
            Sign In
          </Link>
        </div>
      </div>
    );
  }

  const user = session?.user;

  // Calculate stats (in a real app, these would come from the database)
  const stats = {
    videos: userVideos.length,
    followers: 125, // Placeholder
    following: 89,  // Placeholder
    likes: 234      // Placeholder
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <nav className="fixed top-0 z-50 w-full bg-black/80 backdrop-blur-md border-b border-gray-800">
        <div className="relative flex items-center justify-between px-4 py-3">
          <Link href="/" className="text-2xl font-bold text-white">
            Rang<span className="text-pink-500">Manch</span>
          </Link>
          
          {/* Center Navigation Buttons */}
          <div className="absolute left-1/2 transform -translate-x-1/2 flex items-center space-x-6">
            <Link
              href="/"
              className="flex items-center space-x-1 text-gray-300 hover:text-white transition-colors"
            >
              <span>Home</span>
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
            <Link href="/profile" className="h-8 w-8 rounded-full bg-pink-500 flex items-center justify-center text-white font-bold">
              {user?.name?.[0]?.toUpperCase() ?? user?.email?.[0]?.toUpperCase() ?? 'U'}
            </Link>
          </div>
        </div>
      </nav>

      {/* Profile Content */}
      <main className="pt-20">
        <div className="mx-auto max-w-4xl px-4">
          {/* Profile Header */}
          <div className="bg-gray-900 rounded-lg p-6 mb-8">
            <div className="flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-6">
              <div className="h-24 w-24 rounded-full bg-pink-500 flex items-center justify-center text-white text-3xl font-bold">
                {user?.name?.[0]?.toUpperCase() ?? user?.email?.[0]?.toUpperCase() ?? 'U'}
              </div>
              
              <div className="text-center md:text-left flex-1">
                <h1 className="text-3xl font-bold mb-2">{user?.name ?? 'User'}</h1>
                <p className="text-pink-500 text-lg mb-2">@{user?.email?.split('@')[0] ?? 'user'}</p>
                <p className="text-gray-300 mb-4">Welcome to my profile! 🎥</p>
                
                {/* Stats */}
                <div className="flex justify-center md:justify-start space-x-8 mb-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-pink-500">{stats.videos}</div>
                    <div className="text-sm text-gray-400">Videos</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-pink-500">{stats.followers}</div>
                    <div className="text-sm text-gray-400">Followers</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-pink-500">{stats.following}</div>
                    <div className="text-sm text-gray-400">Following</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-pink-500">{stats.likes}</div>
                    <div className="text-sm text-gray-400">Likes</div>
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
                  <button className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-2 rounded-lg font-semibold">
                    Edit Profile
                  </button>
                  <Link
                    href="/auth/signin"
                    className="bg-gray-700 hover:bg-gray-600 text-white px-6 py-2 rounded-lg font-semibold text-center"
                  >
                    Sign Out
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Profile Sections */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* My Videos */}
            <div className="bg-gray-900 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-4">My Videos</h3>
              <div className="space-y-3">
                <div className="bg-gray-800 p-3 rounded-lg">
                  <p className="font-semibold">Dancing Video</p>
                  <p className="text-sm text-gray-400">2 days ago • 45 views</p>
                </div>
                <div className="bg-gray-800 p-3 rounded-lg">
                  <p className="font-semibold">Cooking Tutorial</p>
                  <p className="text-sm text-gray-400">1 week ago • 89 views</p>
                </div>
                <div className="bg-gray-800 p-3 rounded-lg">
                  <p className="font-semibold">Music Cover</p>
                  <p className="text-sm text-gray-400">2 weeks ago • 156 views</p>
                </div>
              </div>
              <Link
                href="/feed"
                className="block mt-4 text-center bg-pink-500 hover:bg-pink-600 text-white py-2 rounded-lg"
              >
                View All Videos
              </Link>
            </div>

            {/* Liked Videos */}
            <div className="bg-gray-900 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-4">Liked Videos</h3>
              <div className="space-y-3">
                <div className="bg-gray-800 p-3 rounded-lg">
                  <p className="font-semibold">Amazing Dance</p>
                  <p className="text-sm text-gray-400">by @creator1</p>
                </div>
                <div className="bg-gray-800 p-3 rounded-lg">
                  <p className="font-semibold">Funny Skit</p>
                  <p className="text-sm text-gray-400">by @creator2</p>
                </div>
                <div className="bg-gray-800 p-3 rounded-lg">
                  <p className="font-semibold">Travel Vlog</p>
                  <p className="text-sm text-gray-400">by @creator3</p>
                </div>
              </div>
              <Link
                href="/feed"
                className="block mt-4 text-center bg-gray-700 hover:bg-gray-600 text-white py-2 rounded-lg"
              >
                View All Liked
              </Link>
            </div>

            {/* Account Settings */}
            <div className="bg-gray-900 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-4">Account Settings</h3>
              <div className="space-y-3">
                <button className="w-full text-left p-3 rounded-lg hover:bg-gray-800 transition-colors">
                  <p className="font-semibold">Privacy Settings</p>
                  <p className="text-sm text-gray-400">Manage your privacy</p>
                </button>
                <button className="w-full text-left p-3 rounded-lg hover:bg-gray-800 transition-colors">
                  <p className="font-semibold">Notification Settings</p>
                  <p className="text-sm text-gray-400">Customize notifications</p>
                </button>
                <button className="w-full text-left p-3 rounded-lg hover:bg-gray-800 transition-colors">
                  <p className="font-semibold">Account Security</p>
                  <p className="text-sm text-gray-400">Password & security</p>
                </button>
              </div>
              <button className="w-full mt-4 bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg">
                Delete Account
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}