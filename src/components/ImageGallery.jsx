import { useState, useEffect } from "react";
import "../styles/ImageGallery.css";

// Generate a colorful placeholder based on index
const generatePlaceholderImage = (index, year) => {
  const colors = [
    "#FF6B6B", "#4ECDC4", "#45B7D1", "#FFA07A", 
    "#98D8C8", "#F7DC6F", "#BB8FCE", "#85C1E9"
  ];
  const color = colors[index % colors.length];
  
  return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='500'%3E%3Crect fill='${encodeURIComponent(color)}' width='600' height='500'/%3E%3Ctext x='50%25' y='50%25' font-size='72' fill='white' text-anchor='middle' dominant-baseline='middle' font-weight='bold'%3EYear ${year}%3C/text%3E%3C/svg%3E`;
};

const ImageGallery = ({ year, sourceYear = year, isExactMatch = true, images, onClose, event }) => {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [imageLoaded, setImageLoaded] = useState(false);

  // Reset loaded state when switching images
  useEffect(() => {
    setImageLoaded(false);
  }, [selectedImageIndex]);

  if (!images || images.length === 0) {
    return (
      <div className="gallery-modal-overlay" onClick={onClose}>
        <div className="gallery-modal" onClick={(e) => e.stopPropagation()}>
          <button className="gallery-close" onClick={onClose}>✕</button>
          <div className="gallery-empty">
            <p>📸 No images available for {year}</p>
            <p className="gallery-empty-hint">Try another year!</p>
          </div>
        </div>
      </div>
    );
  }

  const currentImage = images[selectedImageIndex];
  const totalImages = images.length;

  const handleNext = () => {
    setSelectedImageIndex((prev) => (prev + 1) % totalImages);
  };

  const handlePrev = () => {
    setSelectedImageIndex((prev) => (prev - 1 + totalImages) % totalImages);
  };

  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  const handleImageError = (e) => {
    e.target.src = generatePlaceholderImage(selectedImageIndex, year);
    setImageLoaded(true);
  };

  return (
    <div className="gallery-modal-overlay" onClick={onClose}>
      <div className="gallery-modal" onClick={(e) => e.stopPropagation()}>
        <button className="gallery-close" onClick={onClose}>✕</button>

        <div className="gallery-header">
          <h2 className="gallery-year">{year}</h2>
          {!isExactMatch && sourceYear !== year && (
            <p className="gallery-source-note">📸 Images from {sourceYear}</p>
          )}
          <p className="gallery-event">{event}</p>
        </div>

        <div className="gallery-container">
          <button className="gallery-nav prev" onClick={handlePrev}>
            ◀
          </button>

          <div className="gallery-image-wrapper">
            {!imageLoaded && (
              <div className="gallery-loader">⏳ Loading image...</div>
            )}
            <img
              src={currentImage}
              alt={`${year} - Image ${selectedImageIndex + 1}`}
              className="gallery-main-image"
              onLoad={handleImageLoad}
              onError={handleImageError}
              style={{ display: imageLoaded ? "block" : "none" }}
            />
          </div>

          <button className="gallery-nav next" onClick={handleNext}>
            ▶
          </button>
        </div>

        <div className="gallery-thumbnails">
          {images.map((img, idx) => (
            <div
              key={idx}
              className={`gallery-thumbnail ${
                idx === selectedImageIndex ? "active" : ""
              }`}
              onClick={() => setSelectedImageIndex(idx)}
            >
              <img
                src={img}
                alt={`Thumbnail ${idx + 1}`}
                onError={(e) => {
                  e.target.src = generatePlaceholderImage(idx, year);
                }}
              />
            </div>
          ))}
        </div>

        <div className="gallery-counter">
          {selectedImageIndex + 1} / {totalImages}
        </div>
      </div>
    </div>
  );
};

export default ImageGallery;
