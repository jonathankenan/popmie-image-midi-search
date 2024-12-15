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
  const [similarImages, setSimilarImages] = useState<SimilarImage[]>([
    { url: 'https://via.placeholder.com/150', distance: 1.0 },
    { url: 'https://via.placeholder.com/150', distance: 2.0 },
    { url: 'https://via.placeholder.com/150', distance: 3.0 },
    { url: 'https://via.placeholder.com/150', distance: 4.0 },
    { url: 'https://via.placeholder.com/150', distance: 5.0 },
    { url: 'https://via.placeholder.com/150', distance: 6.0 },
    { url: 'https://via.placeholder.com/150', distance: 7.0 },
    { url: 'https://via.placeholder.com/150', distance: 8.0 },
    { url: 'https://via.placeholder.com/150', distance: 9.0 },
    { url: 'https://via.placeholder.com/150', distance: 10.0 },
    { url: 'https://via.placeholder.com/150', distance: 11.0 },
    { url: 'https://via.placeholder.com/150', distance: 12.0 },
    { url: 'https://via.placeholder.com/150', distance: 13.0 },
    { url: 'https://via.placeholder.com/150', distance: 14.0 },
    { url: 'https://via.placeholder.com/150', distance: 15.0 },
  ]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 12;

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

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = similarImages.slice(indexOfFirstItem, indexOfLastItem);

  const totalPages = Math.ceil(similarImages.length / itemsPerPage);

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  return (
    <nav className="fixed right-0 top-0 z-50 h-screen w-4/5 bg-transparent flex flex-col justify-start items-left">
      <h1 className="text-white text-center text-6xl font-[family-name:var(--font-livvicreg)]">Isi hasil</h1>
      {isLoading ? (
        <p className="text-white">Loading...</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-8">
          {currentItems.length === 0 ? (
            Array.from({ length: 8 }).map((_, index) => (
              <div
                key={index}
                className="relative group cursor-pointer bg-gray-300 rounded-lg overflow-hidden shadow-lg border-2 border-gray-300 p-2"
              >
                <div className="w-full h-48 bg-gray-400 flex items-center justify-center">
                  <p className="text-white">Placeholder</p>
                </div>
              </div>
            ))
          ) : (
            currentItems.map((image, index) => (
              <div
                key={index}
                className="relative group cursor-pointer bg-white rounded-lg overflow-hidden shadow-lg border-2 border-gray-300 p-2"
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
            ))
          )}
        </div>
      )}
      {similarImages.length === 0 && !isLoading && (
        <p className="text-center text-gray-600 mt-8 text-lg">
          Tidak ada gambar mirip yang ditemukan.
        </p>
      )}
      <div className="flex justify-center mt-4">
        <button
          onClick={handlePreviousPage}
          disabled={currentPage === 1}
          className="px-4 py-2 mx-2 bg-gray-700 text-white rounded disabled:opacity-50"
        >
          Previous
        </button>
        <button
          onClick={handleNextPage}
          disabled={currentPage === totalPages}
          className="px-4 py-2 mx-2 bg-gray-700 text-white rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </nav>
  );
}