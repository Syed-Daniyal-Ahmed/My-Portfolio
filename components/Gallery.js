"use client";

import { useState } from "react";
import GalleryImage from "./GalleryImage";

export default function Gallery({ images = [] }) {
  const [selectedImage, setSelectedImage] = useState(null);

  if (!images.length) return null;

  return (
    <>
      {/* Masonry Gallery */}
      <div className="columns-2 md:columns-3 gap-4">
        {images.map((image, index) => (
          <GalleryImage
            key={index}
            image={image}
            onClick={() => setSelectedImage(image)}
          />
        ))}
      </div>

      {/* Popup */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-5 right-7 text-white text-4xl hover:text-lime-400"
          >
            &times;
          </button>

          <img
            src={selectedImage.src}
            alt={selectedImage.alt || "Project image"}
            onClick={(e) => e.stopPropagation()}
            className="max-w-full max-h-[90vh] object-contain rounded-lg"
          />
        </div>
      )}
    </>
  );
}