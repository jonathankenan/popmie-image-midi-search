import { useState, useEffect } from "react";
import axios from "axios";

interface SimilarImage {
  url: string;
  distance: number;
}

interface HasilBarProps {
  selectedFile: File | null;
  selectedZip: File | null;
}

export default function HasilBar({ selectedFile, selectedZip }: HasilBarProps) {
  const [similarImages, setSimilarImages] = useState<SimilarImage[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(() => {
    const fetchData = async () => {
      if (selectedFile) {
        setIsLoading(true);
        try {
          const formData = new FormData();
          formData.append('image', selectedFile);

          const response = await axios.post('/api/upload', formData, {
            headers: {
              'Content-Type': 'multipart/form-data',
            },
          });

          setSimilarImages(response.data.similarImages);
        } catch (error) {
          console.error('Error uploading file:', error);
        } finally {
          setIsLoading(false);
        }
      }
    };

    fetchData();
  }, [selectedFile]);

  useEffect(() => {
    const fetchZipData = async () => {
      if (selectedZip) {
        setIsLoading(true);
        try {
          const formData = new FormData();
          formData.append('zip', selectedZip);

          const response = await axios.post('/api/upload-zip', formData, {
            headers: {
              'Content-Type': 'multipart/form-data',
            },
          });

          setSimilarImages(response.data.similarImages);
        } catch (error) {
          console.error('Error uploading zip file:', error);
        } finally {
          setIsLoading(false);
        }
      }
    };

    fetchZipData();
  }, [selectedZip]);

  return (
    <nav className="fixed right-0 top-0 z-50 h-screen w-4/5 bg-black bg-transparent flex flex-col justify-start items-left">
      <h1 className="text-white text-center text-6xl font-[family-name:var(--font-livvicreg)]">Isi hasil</h1>
      {isLoading ? (
        <p className="text-white">Loading...</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-8">
          {similarImages.map((image, index) => (
            <div
              key={index}
              className="relative group cursor-pointer bg-white rounded-lg overflow-hidden shadow-lg"
              onClick={() => window.open(image.url, "_blank")}
            >
              <img
                src={image.url}
                alt={`Similar image ${index + 1}`}
                className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-gray-900 to-transparent text-white text-sm text-center py-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Distance: {image.distance.toFixed(2)}
              </div>
            </div>
          ))}
        </div>
      )}
      {similarImages.length === 0 && !isLoading && (
        <p className="text-center text-white-600 mt-8 text-lg ">
          Tidak ada gambar mirip yang ditemukan.
        </p>
      )}
    </nav>
  );
}