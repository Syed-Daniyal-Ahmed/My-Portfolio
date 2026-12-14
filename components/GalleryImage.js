"use client";

export default function GalleryImage({ image, onClick }) {
  return (
    <div
      onClick={onClick}
      className="break-inside-avoid mb-4 cursor-pointer overflow-hidden rounded-xl group"
    >
      <img
        src={image.src}
        alt={image.alt || "Project image"}
        className="w-full h-auto object-cover rounded-xl transition-transform duration-500 group-hover:scale-105"
      />
    </div>
  );
}