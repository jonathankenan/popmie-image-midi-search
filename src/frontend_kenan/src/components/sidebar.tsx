"use client";

import { useState } from "react";

interface SideBarProps {
  onFileSelect: (file: File | null) => void;
  onZipSelect: (file: File | null) => void;
}

export default function SideBar({ onFileSelect, onZipSelect }: SideBarProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [selectedZip, setSelectedZip] = useState<File | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || null;
    setSelectedFile(file);
    onFileSelect(file);
  };

  const handleZipChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || null;
    setSelectedZip(file);
    onZipSelect(file);
  };

  return (
    <nav className="fixed left-0 top-0 z-50 h-screen w-60 bg-black flex flex-col justify-start items-center">
      <h1 className="text-white text-6xl font-[family-name:var(--font-futura)]">Audio Searcher</h1>
      <div className="min-h-screen bg-black from-gray-100 to-blue-50">
        <div className="max-w-4xl mx-auto py-10 sm:px-6 lg:px-8">
          <div className="px-4 py-6 sm:px-0">
            <div className="flex flex-col items-center">
              <div className="w-full max-w-md space-y-6">
                <div className="mb-4">
                  <label
                    htmlFor="file-upload"
                    className="block text-2xl font-extrabold text-gray-700 text-center"
                  >
                    Unggah Gambar
                  </label>
                  <div className="relative">
                    <input
                      id="file-upload"
                      type="file"
                      onChange={handleFileChange}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                    <div className="block w-full text-sm text-gray-500 mt-2 bg-white py-2 px-4 rounded-full border border-gray-300 text-center">
                      {selectedFile ? selectedFile.name : "Pilih file"}
                    </div>
                  </div>
                </div>
                <div className="mb-4 mt-4">
                  <label
                    htmlFor="zip-upload"
                    className="block text-2xl font-extrabold text-gray-700 text-center"
                  >
                    Unggah Zip
                  </label>
                  <div className="relative">
                    <input
                      id="zip-upload"
                      type="file"
                      onChange={handleZipChange}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                    <div className="block w-full text-sm text-gray-500 mt-2 bg-white py-2 px-4 rounded-full border border-gray-300 text-center">
                      {selectedZip ? selectedZip.name : "Pilih file"}
                    </div>
                  </div>
                {/* disini untuk menambahkan sesuatu */}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}