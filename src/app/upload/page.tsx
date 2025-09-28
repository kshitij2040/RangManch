"use client";

import { useState } from "react";
import Link from "next/link";
import { api } from "~/utils/api";
import { useRouter } from "next/navigation";

export default function UploadPage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [error, setError] = useState("");
  
  const router = useRouter();
  const createVideo = api.video.create.useMutation();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setFile(e.target.files[0]);
      setError("");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;

    setUploading(true);
    setError("");
    setUploadProgress(0);

    try {
      // First, upload the file
      const formData = new FormData();
      formData.append("file", file);

      setUploadProgress(25);
      const uploadResponse = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      if (!uploadResponse.ok) {
        throw new Error("Failed to upload file");
      }

      const uploadResult = await uploadResponse.json();
      setUploadProgress(50);

      // Then, create the video record
      const demoUserId = "demo-user-123"; // For demo purposes
      
      await createVideo.mutateAsync({
        title: title || undefined,
        description: description || undefined,
        fileName: file.name,
        filePath: uploadResult.filepath,
        userId: demoUserId,
      });

      setUploadProgress(100);
      
      // Success! Navigate to feed
      setTimeout(() => {
        router.push("/feed");
      }, 1000);
      
    } catch (error) {
      console.error("Upload failed:", error);
      setError("Upload failed. Please try again.");
      setUploadProgress(0);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <nav className="fixed top-0 z-50 w-full bg-black/80 backdrop-blur-md border-b border-gray-800">
        <div className="flex items-center justify-between px-4 py-3">
          <Link href="/" className="text-2xl font-bold text-white">
            Rang<span className="text-pink-500">Manch</span>
          </Link>
          <Link
            href="/feed"
            className="rounded-lg border border-pink-500 px-4 py-2 text-pink-500 hover:bg-pink-500 hover:text-white"
          >
            Back to Feed
          </Link>
        </div>
      </nav>

      {/* Upload Form */}
      <main className="pt-16">
        <div className="mx-auto max-w-2xl px-4 py-8">
          <h1 className="mb-8 text-3xl font-bold">Upload Your Video</h1>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="rounded-lg bg-red-500/10 border border-red-500 p-3 text-red-400 text-sm">
                {error}
              </div>
            )}

            {/* File Upload */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Video File
              </label>
              <div className="border-2 border-dashed border-gray-600 rounded-lg p-8 text-center hover:border-pink-500 transition-colors">
                <input
                  type="file"
                  accept="video/*"
                  onChange={handleFileChange}
                  className="hidden"
                  id="video-upload"
                  disabled={uploading}
                />
                <label htmlFor="video-upload" className={`cursor-pointer ${uploading ? 'cursor-not-allowed' : ''}`}>
                  {file ? (
                    <div>
                      <p className="text-pink-500 font-medium">{file.name}</p>
                      <p className="text-sm text-gray-400 mt-1">
                        {!uploading && "Click to change file"}
                      </p>
                    </div>
                  ) : (
                    <div>
                      <div className="text-4xl mb-4">📱</div>
                      <p className="text-gray-300">
                        Click to upload or drag and drop
                      </p>
                      <p className="text-sm text-gray-400 mt-1">
                        MP4, WebM, or MOV (max 100MB)
                      </p>
                    </div>
                  )}
                </label>
              </div>
            </div>

            {/* Upload Progress */}
            {uploading && (
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Uploading...</span>
                  <span>{uploadProgress}%</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div 
                    className="bg-pink-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${uploadProgress}%` }}
                  ></div>
                </div>
              </div>
            )}

            {/* Title */}
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-gray-300 mb-2">
                Title (optional)
              </label>
              <input
                type="text"
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                disabled={uploading}
                className="w-full rounded-lg border border-gray-600 bg-gray-900 px-3 py-2 text-white placeholder-gray-400 focus:border-pink-500 focus:outline-none disabled:opacity-50"
                placeholder="Give your video a catchy title..."
              />
            </div>

            {/* Description */}
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-300 mb-2">
                Description (optional)
              </label>
              <textarea
                id="description"
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                disabled={uploading}
                className="w-full rounded-lg border border-gray-600 bg-gray-900 px-3 py-2 text-white placeholder-gray-400 focus:border-pink-500 focus:outline-none disabled:opacity-50"
                placeholder="Tell your audience about your video..."
              />
            </div>

            {/* Submit Button */}
            <div className="flex space-x-4">
              <button
                type="submit"
                disabled={!file || uploading}
                className="flex-1 rounded-lg bg-pink-600 px-4 py-3 font-semibold text-white hover:bg-pink-500 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {uploading ? `Uploading... ${uploadProgress}%` : "Upload Video"}
              </button>
              <Link
                href="/feed"
                className={`rounded-lg border border-gray-600 px-4 py-3 text-center text-gray-300 hover:bg-gray-800 ${uploading ? 'pointer-events-none opacity-50' : ''}`}
              >
                Cancel
              </Link>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}