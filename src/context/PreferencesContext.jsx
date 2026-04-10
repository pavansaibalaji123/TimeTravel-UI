import { createContext, useContext, useState, useEffect } from "react";

const PreferencesContext = createContext();

// Available themes
export const THEMES = {
  LIGHT: "light",
  DARK: "dark",
  PURPLE_NEON: "purple-neon",
  OCEAN_BLUE: "ocean-blue",
  FOREST_GREEN: "forest-green",
};

export const PreferencesProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("theme");
    return saved || THEMES.DARK;
  });

  const [darkMode, setDarkMode] = useState(theme === THEMES.DARK);

  const [travelHistory, setTravelHistory] = useState(() => {
    const saved = localStorage.getItem("travelHistory");
    return saved ? JSON.parse(saved) : [];
  });

  const [favoriteYears, setFavoriteYears] = useState(() => {
    const saved = localStorage.getItem("favoriteYears");
    return saved ? JSON.parse(saved) : [];
  });

  const [selectedCategory, setSelectedCategory] = useState("All");

  // Save preferences to localStorage
  useEffect(() => {
    localStorage.setItem("theme", theme);
    // Update darkMode based on theme
    setDarkMode(theme !== THEMES.LIGHT);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("travelHistory", JSON.stringify(travelHistory));
  }, [travelHistory]);

  useEffect(() => {
    localStorage.setItem("favoriteYears", JSON.stringify(favoriteYears));
  }, [favoriteYears]);

  const changeTheme = (newTheme) => {
    if (Object.values(THEMES).includes(newTheme)) {
      setTheme(newTheme);
    }
  };

  const toggleDarkMode = () => {
    const newTheme = darkMode ? THEMES.LIGHT : THEMES.DARK;
    setTheme(newTheme);
  };

  const addToTravelHistory = (year) => {
    const newEntry = {
      year,
      timestamp: new Date().toISOString(),
      id: Date.now(),
    };
    setTravelHistory([newEntry, ...travelHistory].slice(0, 50)); // Keep last 50 entries
  };

  const clearTravelHistory = () => {
    setTravelHistory([]);
  };

  const toggleFavoriteYear = (year) => {
    if (favoriteYears.includes(year)) {
      setFavoriteYears(favoriteYears.filter(y => y !== year));
    } else {
      setFavoriteYears([...favoriteYears, year]);
    }
  };

  const isFavorite = (year) => favoriteYears.includes(year);

  return (
    <PreferencesContext.Provider value={{
      theme,
      changeTheme,
      darkMode,
      toggleDarkMode,
      travelHistory,
      addToTravelHistory,
      clearTravelHistory,
      favoriteYears,
      toggleFavoriteYear,
      isFavorite,
      selectedCategory,
      setSelectedCategory,
    }}>
      {children}
    </PreferencesContext.Provider>
  );
};

export const usePreferences = () => {
  const context = useContext(PreferencesContext);
  if (!context) {
    throw new Error("usePreferences must be used within PreferencesProvider");
  }
  return context;
};
