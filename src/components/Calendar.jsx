import { useState, useEffect } from "react";
import "../styles/Calendar.css";

const Calendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);
  const [searchYear, setSearchYear] = useState("");
  const [searchMonth, setSearchMonth] = useState("");
  const [searchDay, setSearchDay] = useState("");
  const [dayOfWeek, setDayOfWeek] = useState("");
  const [dateInfo, setDateInfo] = useState("");

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const dayNames = [
    "Sunday", "Monday", "Tuesday", "Wednesday",
    "Thursday", "Friday", "Saturday"
  ];

  const getDaysInMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
  };

  const handleDateClick = (day) => {
    const selected = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    setSelectedDate(selected);
    const dayName = dayNames[selected.getDay()];
    const dateString = `${monthNames[selected.getMonth()]} ${day}, ${selected.getFullYear()}`;
    setDayOfWeek(dayName);
    setDateInfo(dateString);
  };

  const handleSearchDate = () => {
    if (searchYear && searchMonth && searchDay) {
      const year = parseInt(searchYear);
      const month = parseInt(searchMonth) - 1;
      const day = parseInt(searchDay);

      const searchedDate = new Date(year, month, day);
      
      // Validate date
      if (month < 0 || month > 11 || day < 1 || day > 31) {
        setDateInfo("❌ Invalid date!");
        setDayOfWeek("");
        return;
      }

      if (searchedDate.getMonth() !== month) {
        setDateInfo("❌ Invalid date!");
        setDayOfWeek("");
        return;
      }

      const dayName = dayNames[searchedDate.getDay()];
      const dateString = `${monthNames[month]} ${day}, ${year}`;
      setDayOfWeek(dayName);
      setDateInfo(dateString);
    }
  };

  const renderCalendar = () => {
    const daysInMonth = getDaysInMonth(currentDate);
    const firstDay = getFirstDayOfMonth(currentDate);
    const days = [];

    // Empty cells for days before month starts
    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-${i}`} className="calendar-empty"></div>);
    }

    // Days of month
    for (let day = 1; day <= daysInMonth; day++) {
      const isSelected = selectedDate && 
        selectedDate.getDate() === day &&
        selectedDate.getMonth() === currentDate.getMonth() &&
        selectedDate.getFullYear() === currentDate.getFullYear();

      const isToday = 
        new Date().getDate() === day &&
        new Date().getMonth() === currentDate.getMonth() &&
        new Date().getFullYear() === currentDate.getFullYear();

      days.push(
        <div
          key={day}
          className={`calendar-day ${isSelected ? "selected" : ""} ${isToday ? "today" : ""}`}
          onClick={() => handleDateClick(day)}
        >
          {day}
        </div>
      );
    }

    return days;
  };

  return (
    <div className="calendar-container">
      <div className="calendar-wrapper">
        {/* Calendar Display */}
        <div className="calendar-display">
          <div className="calendar-header">
            <button className="calendar-nav" onClick={handlePrevMonth}>◀</button>
            <h3 className="calendar-month">
              {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
            </h3>
            <button className="calendar-nav" onClick={handleNextMonth}>▶</button>
          </div>

          <div className="calendar-weekdays">
            {dayNames.map(day => (
              <div key={day} className="weekday">{day.slice(0, 3)}</div>
            ))}
          </div>

          <div className="calendar-days">
            {renderCalendar()}
          </div>
        </div>

        {/* Date Search */}
        <div className="date-search-section">
          <h4>🔍 Search Date</h4>
          <div className="date-inputs">
            <input
              type="number"
              placeholder="Year"
              value={searchYear}
              onChange={(e) => setSearchYear(e.target.value)}
              min="1900"
              max="2100"
              className="date-input"
            />
            <input
              type="number"
              placeholder="Month (1-12)"
              value={searchMonth}
              onChange={(e) => setSearchMonth(e.target.value)}
              min="1"
              max="12"
              className="date-input"
            />
            <input
              type="number"
              placeholder="Day"
              value={searchDay}
              onChange={(e) => setSearchDay(e.target.value)}
              min="1"
              max="31"
              className="date-input"
            />
          </div>
          <button className="search-date-btn" onClick={handleSearchDate}>
            📅 Find Day
          </button>

          {dateInfo && (
            <div className="date-result">
              <p className="result-date">{dateInfo}</p>
              {dayOfWeek && (
                <p className="result-day">📍 <strong>{dayOfWeek}</strong></p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Calendar;
