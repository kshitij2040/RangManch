"use client";

import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <nav className="fixed top-0 z-50 w-full bg-black/80 backdrop-blur-md">
        <div className="flex items-center justify-between px-4 py-3">
          <Link href="/" className="text-2xl font-bold text-white">
            Rang<span className="text-pink-500">Manch</span>
          </Link>
          <div className="flex space-x-4">
            <Link
              href="/auth/signin"
              className="rounded-lg bg-pink-500 px-4 py-2 text-white hover:bg-pink-600"
            >
              Sign In
            </Link>
            <Link
              href="/auth/signup"
              className="rounded-lg border border-pink-500 px-4 py-2 text-pink-500 hover:bg-pink-500 hover:text-white"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="flex min-h-screen flex-col items-center justify-center pt-16">
        <div className="text-center">
                    <h1 className="text-6xl font-bold text-center mb-8">
            Rang<span className="text-pink-500">Manch</span>
          </h1>
          <p className="mb-8 text-xl text-gray-300">
            Discover amazing short videos and share your creativity with the world
          </p>
          <div className="flex justify-center items-center space-x-4">
            <Link
              href="/feed"
              className="rounded-lg bg-pink-500 px-8 py-3 text-lg font-semibold text-white hover:bg-pink-600"
            >
              Explore Feed
            </Link>
            <Link
              href="/upload"
              className="rounded-lg border border-pink-500 px-8 py-3 text-lg font-semibold text-pink-500 hover:bg-pink-500 hover:text-white"
            >
              Upload Video
            </Link>
          </div>
        </div>

        {/* Features */}
        <div className="mt-16 grid max-w-4xl grid-cols-1 gap-8 px-4 md:grid-cols-3">
          <div className="text-center">
            <div className="mb-4 text-4xl">🎥</div>
            <h3 className="mb-2 text-xl font-semibold">Create</h3>
            <p className="text-gray-400">Upload and share your amazing videos</p>
          </div>
          <div className="text-center">
            <div className="mb-4 text-4xl">❤️</div>
            <h3 className="mb-2 text-xl font-semibold">Engage</h3>
            <p className="text-gray-400">Like and interact with content you love</p>
          </div>
          <div className="text-center">
            <div className="mb-4 text-4xl">🌟</div>
            <h3 className="mb-2 text-xl font-semibold">Discover</h3>
            <p className="text-gray-400">Find new creators and trending videos</p>
          </div>
        </div>
      </div>
    </main>
  );
}
