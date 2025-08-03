


import React, { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext();

const validThemes = ["theme1", "theme2", "theme3"];

export function ThemeProvider({ children }) {
  const [themeName, setThemeName] = useState("theme1");

  useEffect(() => {
    const stored = localStorage.getItem("app-theme");
    if (stored && validThemes.includes(stored)) setThemeName(stored);
  }, []);

  // <-- Add this effect here:
  useEffect(() => {
    localStorage.setItem("app-theme", themeName);
    document.body.setAttribute("data-theme", themeName);  // important for CSS theming
  }, [themeName]);

  return (
    <ThemeContext.Provider value={{ themeName, setThemeName }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within ThemeProvider");
  return context;
}
