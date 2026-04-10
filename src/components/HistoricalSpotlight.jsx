import { useState, useEffect } from "react";
import { useTimeTravel } from "../context/TimeTravelContext";
import { usePreferences } from "../context/PreferencesContext";
import { eventsDatabase, getEventForYear, getImagesForYear, getImagesWithSourceYear } from "../data/eventsDatabase";
import "../styles/HistoricalSpotlight.css";

const HistoricalSpotlight = () => {
  const { jumpToYear, year } = useTimeTravel();
  const { darkMode, addToTravelHistory } = usePreferences();
  const [featuredEvent, setFeaturedEvent] = useState(null);
  const [isFlipping, setIsFlipping] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [eventImages, setEventImages] = useState([]);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  // Get category color
  const getCategoryColor = (category) => {
    const colors = {
      Technology: "#00d4ff",
      "World Events": "#ff6b6b",
      Space: "#9d4edd",
      Entertainment: "#ff006e",
      Health: "#4caf50",
      Science: "#ffb703",
      Environment: "#06ffa5",
      Finance: "#ffd60a",
      Work: "#3a86ff",
      Economy: "#ff006e",
      "Social Media": "#00d9ff",
    };
    return colors[category] || "#ffb74d";
  };

  // Initialize with current year or random event
  useEffect(() => {
    const currentYearEvent = getEventForYear(year);
    if (currentYearEvent) {
      setFeaturedEvent(currentYearEvent);
      const images = getImagesForYear(year);
      setEventImages(images);
    } else {
      const randomEvent =
        eventsDatabase[Math.floor(Math.random() * eventsDatabase.length)];
      setFeaturedEvent(randomEvent);
      const images = getImagesForYear(randomEvent.year);
      setEventImages(images);
    }
    setShowDetails(false);
    setSelectedImageIndex(0);
  }, [year]);

  const getNextEvent = () => {
    const currentIndex = eventsDatabase.findIndex(
      (e) => e.year === featuredEvent.year && e.event === featuredEvent.event
    );
    const nextEvent =
      eventsDatabase[(currentIndex + 1) % eventsDatabase.length];
    setIsFlipping(true);
    setTimeout(() => {
      setFeaturedEvent(nextEvent);
      const images = getImagesForYear(nextEvent.year);
      setEventImages(images);
      setSelectedImageIndex(0);
      setIsFlipping(false);
      setShowDetails(false);
    }, 300);
  };

  const getPreviousEvent = () => {
    const currentIndex = eventsDatabase.findIndex(
      (e) => e.year === featuredEvent.year && e.event === featuredEvent.event
    );
    const previousEvent =
      eventsDatabase[
        (currentIndex - 1 + eventsDatabase.length) % eventsDatabase.length
      ];
    setIsFlipping(true);
    setTimeout(() => {
      setFeaturedEvent(previousEvent);
      const images = getImagesForYear(previousEvent.year);
      setEventImages(images);
      setSelectedImageIndex(0);
      setIsFlipping(false);
      setShowDetails(false);
    }, 300);
  };

  const handleJumpToEvent = () => {
    if (featuredEvent) {
      jumpToYear(featuredEvent.year);
      addToTravelHistory(featuredEvent.year);
    }
  };

  const getDecadeName = (year) => {
    const decade = Math.floor(year / 10) * 10;
    return `${decade}s`;
  };

  const getHistoricalPeriod = (year) => {
    if (year >= 2000) return "Modern Era";
    if (year >= 1980) return "Information Age";
    if (year >= 1950) return "Post-War Period";
    return "Historical Period";
  };

  const toggleDetails = () => {
    setShowDetails(!showDetails);
  };

  const handleNextImage = () => {
    setSelectedImageIndex((prev) => (prev + 1) % eventImages.length);
  };

  const handlePreviousImage = () => {
    setSelectedImageIndex((prev) => 
      (prev - 1 + eventImages.length) % eventImages.length
    );
  };

  const handleImageThumbnailClick = (index) => {
    setSelectedImageIndex(index);
  };

  if (!featuredEvent) return null;

  const categoryColor = getCategoryColor(featuredEvent.category);

  return (
    <div className={`historical-spotlight-wrapper ${darkMode ? "dark-mode" : ""}`}>
      {/* Background effects */}
      <div className="spotlight-bg" />
      <div className="spotlight-overlay" />

      {/* Main card */}
      <div className={`spotlight-card ${isFlipping ? "flipping" : ""}`}>
        {/* Decorative elements */}
        <div className="spotlight-corner top-left" />
        <div className="spotlight-corner top-right" />
        <div className="spotlight-corner bottom-left" />
        <div className="spotlight-corner bottom-right" />

        {/* Morphing blob background */}
        <div className="spotlight-blob" style={{ "--blob-color": categoryColor }} />

        {/* Content wrapper */}
        <div className="spotlight-content">
          {/* Header section */}
          <div className="spotlight-header">
            <div className="historical-period">
              {getHistoricalPeriod(featuredEvent.year)}
            </div>
            <div
              className="category-badge"
              style={{ borderColor: categoryColor, color: categoryColor }}
            >
              {featuredEvent.category}
            </div>
          </div>

          {/* Year display */}
          <div className="spotlight-year-section">
            <div className="decade-label">{getDecadeName(featuredEvent.year)}</div>
            <div className="year-display">{featuredEvent.year}</div>
            <div className="period-indicator">
              {Math.abs(featuredEvent.year - new Date().getFullYear())} years
              {featuredEvent.year > new Date().getFullYear() ? " away" : " ago"}
            </div>
          </div>

          {/* Event title */}
          <div className="spotlight-title">{featuredEvent.event}</div>

          {/* Event description */}
          <div className={`spotlight-description ${showDetails ? "expanded" : ""}`}>
            <p>{featuredEvent.description}</p>
          </div>

          {/* Details toggle */}
          <button className="details-toggle" onClick={toggleDetails}>
            {showDetails ? "Show Less" : "Learn More"} ✨
          </button>

          {/* Image Gallery - Shows when details expanded */}
          {showDetails && eventImages.length > 0 && (
            <div className="spotlight-image-gallery">
              <div className="gallery-title">
                📸 Historical Images from {featuredEvent.year}
              </div>

              {/* Main image display */}
              <div className="gallery-main-image-container">
                <img
                  src={eventImages[selectedImageIndex]}
                  alt={`${featuredEvent.event} - Image ${selectedImageIndex + 1}`}
                  className="gallery-main-image"
                />
                <div className="image-counter">
                  {selectedImageIndex + 1} / {eventImages.length}
                </div>
                
                {/* Image navigation buttons */}
                {eventImages.length > 1 && (
                  <div className="image-nav-buttons">
                    <button
                      className="image-nav-btn prev"
                      onClick={handlePreviousImage}
                      title="Previous image"
                    >
                      ❮
                    </button>
                    <button
                      className="image-nav-btn next"
                      onClick={handleNextImage}
                      title="Next image"
                    >
                      ❯
                    </button>
                  </div>
                )}
              </div>

              {/* Image thumbnails */}
              {eventImages.length > 1 && (
                <div className="gallery-thumbnails">
                  {eventImages.map((img, idx) => (
                    <img
                      key={idx}
                      src={img}
                      alt={`Thumbnail ${idx + 1}`}
                      className={`thumbnail ${
                        idx === selectedImageIndex ? "active" : ""
                      }`}
                      onClick={() => handleImageThumbnailClick(idx)}
                      title={`View image ${idx + 1}`}
                    />
                  ))}
                </div>
              )}

              <div className="gallery-info">
                Discover the visual history of {featuredEvent.year}
              </div>
            </div>
          )}

          {/* Show message when no images available */}
          {showDetails && eventImages.length === 0 && (
            <div className="no-images-message">
              📭 No images available for this year, but you can still explore the event details!
            </div>
          )}
          <div className="spotlight-stats">
            <div className="stat-item">
              <span className="stat-icon">📅</span>
              <span className="stat-label">Year</span>
              <span className="stat-value">{featuredEvent.year}</span>
            </div>
            <div className="stat-item">
              <span className="stat-icon">🏷️</span>
              <span className="stat-label">Type</span>
              <span className="stat-value">{featuredEvent.category}</span>
            </div>
            <div className="stat-item">
              <span className="stat-icon">⏳</span>
              <span className="stat-label">Period</span>
              <span className="stat-value">{getHistoricalPeriod(featuredEvent.year)}</span>
            </div>
          </div>

          {/* Action buttons */}
          <div className="spotlight-actions">
            <button className="nav-btn prev-btn" onClick={getPreviousEvent} title="Previous event">
              ← Previous
            </button>

            <button className="jump-btn" onClick={handleJumpToEvent}>
              Travel to {featuredEvent.year}
            </button>

            <button className="nav-btn next-btn" onClick={getNextEvent} title="Next event">
              Next →
            </button>
          </div>

          {/* Inspirational quote */}
          <div className="spotlight-quote">
            "Every event in history teaches us something about humanity"
          </div>
        </div>
      </div>
    </div>
  );
};

export default HistoricalSpotlight;
