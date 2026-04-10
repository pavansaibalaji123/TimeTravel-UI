import { createContext, useContext, useState } from "react";

const TimeTravelContext = createContext();

export const TimeTravelProvider = ({ children }) => {
  const currentYear = new Date().getFullYear();
  const [year, setYear] = useState(currentYear);
  const [displayMode, setDisplayMode] = useState("explore"); // explore | timeline | search
  const [searchQuery, setSearchQuery] = useState("");

  const jumpYear = (value) => {
    setYear((prev) => {
      const newYear = prev + value;
      // Limit years between 1940 and 2050
      return Math.max(1940, Math.min(2050, newYear));
    });
  };

  const jumpToYear = (targetYear) => {
    setYear(Math.max(1940, Math.min(2050, targetYear)));
  };

  const goToPresentDay = () => {
    setYear(currentYear);
  };

  return (
    <TimeTravelContext.Provider value={{ 
      year, 
      setYear, 
      jumpYear,
      jumpToYear,
      goToPresentDay,
      currentYear,
      displayMode,
      setDisplayMode,
      searchQuery,
      setSearchQuery,
    }}>
      {children}
    </TimeTravelContext.Provider>
  );
};

export const useTimeTravel = () => useContext(TimeTravelContext);