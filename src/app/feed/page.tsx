"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { useSession } from "next-auth/react";

interface Video {
  id: string;
  title?: string | null;
  description?: string | null;
  filePath: string;
  views: number;
  user: {
    id: string;
    username: string;
    name?: string | null;
  };
  _count: {
    likes: number;
  };
}

export default function FeedPage() {
  const { data: session, status } = useSession();
  const [videos, setVideos] = useState<Video[]>([]);
  const [likedVideos, setLikedVideos] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);

  // Fetch videos from the API
  useEffect(() => {
    if (status === "authenticated") {
      const fetchVideos = async () => {
        try {
          type ApiResponse = Array<{
            result?: {
              data?: {
                json?: {
                  videos?: Video[];
                };
              };
            };
          }>;
          const response = await fetch('/api/trpc/video.getFeed?batch=1&input=%7B%220%22%3A%7B%22json%22%3A%7B%22limit%22%3A20%7D%7D%7D');
          const data = (await response.json()) as ApiResponse;
          
          console.log('API Response:', data); // Debug log
          
          const videosFromApi = data?.[0]?.result?.data?.json?.videos;
          if (Array.isArray(videosFromApi)) {
            setVideos(videosFromApi);
          } else {
            console.log('No videos found in response');
          }
        } catch (err) {
          console.error('Error fetching videos:', err);
          setError('Failed to load videos');
        } finally {
          setLoading(false);
        }
      };

      void fetchVideos();
    }
  }, [status]);
  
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

  // Early returns after all hooks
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
            You need to be signed in to view the feed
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

  // Get user data from session
  const user = session?.user;

  const handleLike = async (videoId: string) => {
    if (!user?.id) return;
    
    try {
      const response = await fetch('/api/trpc/video.toggleLike?batch=1', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          0: {
            json: {
              videoId,
              userId: user.id
            }
          }
        }),
      });
      
      type ToggleLikeResponse = Array<{
        result?: {
          data?: {
            json?: {
              liked?: boolean;
            };
          };
        };
      }>;
      const data = (await response.json()) as ToggleLikeResponse;
      
      console.log('Like response:', data); // Debug log
      
      if (data[0]?.result?.data?.json?.liked) {
        setLikedVideos(prev => new Set([...prev, videoId]));
      } else {
        setLikedVideos(prev => {
          const newSet = new Set(prev);
          newSet.delete(videoId);
          return newSet;
        });
      }
    } catch (err) {
      console.error('Error toggling like:', err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <p>Loading videos...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <p>Error loading videos: {error}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="mt-4 bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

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
              href="/"
              className="flex items-center space-x-1 text-gray-300 hover:text-white transition-colors"
            >
              <span>Home</span>
            </Link>
            <Link
              href="/feed"
              className="flex items-center space-x-1 text-pink-500 font-semibold"
            >
              <span>Feed</span>
            </Link>
          </div>
          
          <div className="flex items-center space-x-4">
            <Link
              href="/upload"
              className="flex items-center space-x-2 rounded-lg bg-pink-500 px-4 py-2 text-white hover:bg-pink-600"
            >
              <span>+</span>
              <span>Upload</span>
            </Link>
            
            {/* Profile Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowProfileDropdown(!showProfileDropdown)}
                className="h-8 w-8 rounded-full bg-pink-500 flex items-center justify-center text-white font-bold hover:bg-pink-600 transition-colors"
              >
                {user?.username?.[0]?.toUpperCase() ?? 'U'}
              </button>
              
              {showProfileDropdown && (
                <div className="absolute right-0 mt-2 w-48 bg-gray-900 border border-gray-700 rounded-lg shadow-lg z-50">
                  <div className="py-2">
                    <div className="px-4 py-2 border-b border-gray-700">
                      <p className="font-semibold text-white">{user?.name ?? 'User'}</p>
                      <p className="text-sm text-gray-400">@{user?.username ?? 'unknown'}</p>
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

      {/* Feed Content */}
      <main className="pt-16">
        <div className="mx-auto max-w-lg">
          {videos.length === 0 ? (
            <div className="text-center py-16">
              <h2 className="text-2xl font-bold mb-4">No videos yet!</h2>
              <p className="text-gray-400 mb-6">
                Be the first to upload a video to RangManch
              </p>
              <Link
                href="/upload"
                className="rounded-lg bg-pink-500 px-6 py-3 font-semibold text-white hover:bg-pink-600"
              >
                Upload First Video
              </Link>
            </div>
          ) : (
            <>
              {videos.map((video) => (
                <div key={video.id} className="mb-4 bg-gray-900 rounded-lg overflow-hidden">
                  {/* Video player */}
                  <div className="aspect-[9/16] bg-gray-800 flex items-center justify-center relative">
                    {video.filePath?.startsWith('/uploads/') ? (
                      <video
                        src={video.filePath}
                        className="w-full h-full object-cover"
                        controls
                        preload="metadata"
                      />
                    ) : (
                      <div className="text-center">
                        <p className="text-white font-semibold mb-2">{video.title ?? 'Untitled Video'}</p>
                        <p className="text-sm text-gray-300">Video Player</p>
                        <div className="mt-4 bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded-full inline-flex items-center space-x-2">
                          <span>Play</span>
                        </div>
                      </div>
                    )}
                  </div>
                  
                  {/* Video info */}
                  <div className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="h-10 w-10 rounded-full bg-pink-500 flex items-center justify-center text-white font-bold">
                          {video.user?.username?.[0]?.toUpperCase() ?? 'U'}
                        </div>
                        <div>
                          <p className="font-semibold">@{video.user?.username ?? 'unknown'}</p>
                          {video.title && (
                            <p className="text-sm font-medium">{video.title}</p>
                          )}
                          {video.description && (
                            <p className="text-sm text-gray-400">{video.description}</p>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <button
                          onClick={() => handleLike(video.id)}
                          className={`flex items-center space-x-1 transition-colors ${
                            likedVideos.has(video.id)
                              ? 'text-red-500' 
                              : 'text-gray-400 hover:text-red-500'
                          }`}
                        >
                          <span>{likedVideos.has(video.id) ? 'Liked' : 'Like'}</span>
                          <span>{video._count.likes + (likedVideos.has(video.id) ? 1 : 0)}</span>
                        </button>
                        <button className="flex items-center space-x-1 text-gray-400 hover:text-blue-500">
                          <span>👁️</span>
                          <span>{video.views}</span>
                        </button>
                        <button className="flex items-center space-x-1 text-gray-400 hover:text-green-500">
                          <span>📤</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              
              {/* Upload encouragement */}
              <div className="text-center py-8 border-2 border-dashed border-gray-700 rounded-lg mt-8">
                <h3 className="text-lg font-semibold mb-2">Upload More Videos!</h3>
                <p className="text-gray-400 mb-4">
                  Keep creating amazing content
                </p>
                <Link
                  href="/upload"
                  className="inline-flex items-center space-x-2 rounded-lg bg-pink-500 px-6 py-3 font-semibold text-white hover:bg-pink-600"
                >
                  <span>Upload Video</span>
                </Link>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}