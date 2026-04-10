import { useState, useEffect } from "react";
import { useTimeTravel } from "../context/TimeTravelContext";
import { usePreferences } from "../context/PreferencesContext";
import { getEventForYear, getNearbyEvents, getCategories, searchEvents, getImagesForYear, getImagesWithSourceYear } from "../data/eventsDatabase";
import ImageGallery from "./ImageGallery";
import HistoricalSpotlight from "./HistoricalSpotlight";
import "../styles/Timeline.css";

const Timeline = () => {
  const { year, jumpYear, jumpToYear, goToPresentDay, currentYear, searchQuery, setSearchQuery } = useTimeTravel();
  const { darkMode, toggleFavoriteYear, isFavorite, addToTravelHistory } = usePreferences();
  const [showSearch, setShowSearch] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  const [showGallery, setShowGallery] = useState(false);
  const [jumpInputYear, setJumpInputYear] = useState("");
  const [isYearEntering, setIsYearEntering] = useState(false);
  const [autoJumpTimer, setAutoJumpTimer] = useState(null);

  const event = getEventForYear(year);
  const images = getImagesForYear(year);
  const imageSourceData = getImagesWithSourceYear(year);
  const nearbyEvents = getNearbyEvents(year, 15);
  const categories = getCategories();

  // Keyboard navigation for gallery
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (showGallery) {
        if (e.key === "Escape") {
          setShowGallery(false);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [showGallery]);

  // Trigger animation when entering a new year
  useEffect(() => {
    setIsYearEntering(true);
    const timer = setTimeout(() => setIsYearEntering(false), 1200);
    return () => clearTimeout(timer);
  }, [year]);

  // Auto-jump with debounce when year input is complete
  useEffect(() => {
    if (autoJumpTimer) {
      clearTimeout(autoJumpTimer);
    }

    if (jumpInputYear && jumpInputYear.length === 4) {
      const timer = setTimeout(() => {
        const targetYear = parseInt(jumpInputYear);
        if (!isNaN(targetYear) && targetYear >= 1940 && targetYear <= 2050) {
          handleYearSelect(targetYear);
          setJumpInputYear("");
        }
      }, 500); // 500ms delay after typing stops
      setAutoJumpTimer(timer);
    }

    return () => {
      if (autoJumpTimer) {
        clearTimeout(autoJumpTimer); 
      }
    };
  }, [jumpInputYear]);

  const handleYearJump = (value) => {
    jumpYear(value);
    addToTravelHistory(year + value);
  };

  const handleYearSelect = (selectedYear) => {
    jumpToYear(selectedYear);
    addToTravelHistory(selectedYear);
  };

  const handleSearch = () => {
    if (searchQuery.trim()) {
      const results = searchEvents(searchQuery);
      setSearchResults(results);
    }
  };

  const toggleFavorite = () => {
    toggleFavoriteYear(year);
  };

  const handleYearBoxClick = () => {
    if (images && images.length > 0) {
      setShowGallery(true);
    }
  };

  const handleJumpToYear = () => {
    const targetYear = parseInt(jumpInputYear);
    if (!isNaN(targetYear) && targetYear >= 1940 && targetYear <= 2050) {
      handleYearSelect(targetYear);
      setJumpInputYear("");
    }
  };

  return (
    <div className={`timeline-container ${darkMode ? 'dark-mode' : ''}`}>
      {/* Welcome Banner */}
      <div className="welcome-banner">
        <h1 className="welcome-title">Welcome to TimeTravel UI</h1>
        <p className="welcome-subtitle">Explore history, jump through time, and discover extraordinary events</p>
      </div>

      {/* Historical Spotlight Feature */}
      <HistoricalSpotlight />

      {/* Year Display - Clickable for Gallery */}
      <div 
        className={`year-box ${images && images.length > 0 ? 'clickable' : ''} ${isYearEntering ? 'year-entering' : ''}`}
        onClick={handleYearBoxClick}
        title={images && images.length > 0 ? "Click to view images from this year" : "No images available"}
      >
        <h1 className={`year-display ${isYearEntering ? 'year-entry-animation' : ''}`}>{year}</h1>
        <p className="year-label">Current Year</p>
        {images && images.length > 0 && (
          <p className="gallery-hint">📸 Click to view {images.length} image{images.length !== 1 ? 's' : ''}</p>
        )}
        {year !== currentYear && (
          <button className="present-btn" onClick={(e) => {
            e.stopPropagation();
            goToPresentDay();
          }}>
            ↩️ Return to Present
          </button>
        )}
      </div>

      {/* Quick Navigation Controls */}
      <div className="controls">
        <button className="nav-btn large-jump" onClick={() => handleYearJump(-100)}>← 100Y</button>
        <button className="nav-btn medium-jump" onClick={() => handleYearJump(-10)}>← 10Y</button>
        <button className="nav-btn small-jump" onClick={() => handleYearJump(-1)}>← 1Y</button>

        <button className="jump-btn" onClick={() => setShowSearch(!showSearch)}>
          {showSearch ? "✖ Close" : "🔍 Search"}
        </button>

        <button className="nav-btn small-jump" onClick={() => handleYearJump(1)}>1Y →</button>
        <button className="nav-btn medium-jump" onClick={() => handleYearJump(10)}>10Y →</button>
        <button className="nav-btn large-jump" onClick={() => handleYearJump(100)}>100Y →</button>
      </div>

      {/* Jump to Year Section */}
      <div className="jump-year-section">
        <div className="jump-year-box">
          <input
            type="number"
            placeholder="Enter year (auto-jump on complete)"
            value={jumpInputYear}
            onChange={(e) => setJumpInputYear(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleJumpToYear()}
            className={`jump-year-input ${jumpInputYear.length === 4 ? 'ready-to-jump' : ''}`}
            min="1940"
            max="2050"
            maxLength="4"
          />
          {jumpInputYear.length === 4 && (
            <div className="jump-ready-indicator">
              <span className="jump-indicator-pulse">⚡ Auto-jumping...</span>
            </div>
          )}
          {jumpInputYear.length < 4 && jumpInputYear && (
            <div className="jump-hint">
              <span className="digits-remaining">{4 - jumpInputYear.length} more digit{4 - jumpInputYear.length !== 1 ? 's' : ''}</span>
            </div>
          )}
          <button className="jump-year-btn" onClick={handleJumpToYear} disabled={jumpInputYear.length !== 4}>
            🚀 Jump
          </button>
        </div>
      </div>

      {/* Search Section */}
      {showSearch && (
        <div className="search-section">
          <div className="search-box">
            <input
              type="text"
              placeholder="Search events, years, or categories..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSearch()}
              className="search-input"
            />
            <button className="search-btn" onClick={handleSearch}>Search</button>
          </div>

          {searchResults.length > 0 && (
            <div className="search-results">
              <h3>Found {searchResults.length} event(s)</h3>
              <div className="results-list">
                {searchResults.slice(0, 10).map((result, idx) => (
                  <div
                    key={idx}
                    className="result-item"
                    onClick={() => {
                      handleYearSelect(result.year);
                      setShowSearch(false);
                    }}
                  >
                    <span className="result-year">{result.year}</span>
                    <span className="result-event">{result.event}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Current Event Display */}
      {event ? (
        <div className="event-box featured">
          <div className="event-header">
            <h3>📍 Historical Event</h3>
            <button 
              className={`favorite-btn ${isFavorite(year) ? 'favorited' : ''}`}
              onClick={toggleFavorite}
              title={isFavorite(year) ? "Remove from favorites" : "Add to favorites"}
            >
              {isFavorite(year) ? "★" : "☆"}
            </button>
          </div>
          <h2 className="event-title">{event.event}</h2>
          <p className="event-category">{event.category}</p>
          <p className="event-description">{event.description}</p>
          {images && images.length > 0 && (
            <button 
              className="view-images-btn"
              onClick={handleYearBoxClick}
            >
              📸 View {images.length} Image{images.length !== 1 ? 's' : ''} from {year}
            </button>
          )}
        </div>
      ) : (
        <div className="event-box no-event">
          <h3>No major events recorded for this year</h3>
          <p>But history is always being made!</p>
        </div>
      )}

      {/* Nearby Events Timeline */}
      <div className="nearby-events">
        <h3>📅 Nearby Events (±15 years)</h3>
        <div className="events-grid">
          {nearbyEvents.slice(0, 6).map((evt, idx) => (
            <div
              key={idx}
              className={`event-card ${evt.year === year ? 'active' : ''} ${isFavorite(evt.year) ? 'favorited' : ''}`}
              onClick={() => handleYearSelect(evt.year)}
            >
              <div className="event-card-year">{evt.year}</div>
              <div className="event-card-emoji">{evt.event.split(" ")[0]}</div>
              <div className="event-card-text">{evt.event.substring(2)}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Year Input */}
      <div className="year-input-section">
        <label htmlFor="yearInput">Jump to a specific year:</label>
        <div className="year-input-group">
          <input
            id="yearInput"
            type="number"
            min="1940"
            max="2050"
            value={year}
            onChange={(e) => handleYearSelect(Number(e.target.value))}
            className="year-input"
          />
          <button className="quick-jump-btn" onClick={() => handleYearSelect(2000)}>Y2K</button>
          <button className="quick-jump-btn" onClick={() => handleYearSelect(1969)}>Moon</button>
          <button className="quick-jump-btn" onClick={() => handleYearSelect(currentYear)}>Today</button>
        </div>
      </div>

      {/* Image Gallery Modal */}
      {showGallery && (
        <ImageGallery
          year={year}
          sourceYear={imageSourceData.sourceYear}
          isExactMatch={imageSourceData.isExactMatch}
          images={images}
          event={event?.event || "Historical Event"}
          onClose={() => setShowGallery(false)}
        />
      )}
    </div>
  );
};

export default Timeline;
