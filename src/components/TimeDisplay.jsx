import { useState, useEffect } from "react";
import "../styles/TimeDisplay.css";

const TimeDisplay = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [yearClicked, setYearClicked] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (date) => {
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    });
  };

  const formatDate = (date) => {
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const handleYearClick = () => {
    setYearClicked(true);
    setTimeout(() => setYearClicked(false), 1000);
  };

  const year = currentTime.getFullYear();
  const month = currentTime.toLocaleDateString("en-US", { month: "long" });
  const day = currentTime.getDate();
  const weekday = currentTime.toLocaleDateString("en-US", { weekday: "long" });

  return (
    <div className="time-display">
      <div className="time-content">
        <div className="time-icon">🕐</div>
        <div className="time-info">
          <p className="current-time">{formatTime(currentTime)}</p>
          <p className="current-date">
            {weekday}, {month} {day},{" "}
            <span
              className={`year-click ${yearClicked ? "year-animated" : ""}`}
              onClick={handleYearClick}
            >
              {year}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default TimeDisplay;
