
import React from "react";
import { useTheme } from "../contexts/ThemeContext";
import "../styles/ThemeSelector.css";

export default function ThemeSelector({ onThemeSelected }) {
  const { themeName, setThemeName } = useTheme();

  function handleChange(e) {
    setThemeName(e.target.value);
    // Call function passed from header to close menu
    if (typeof onThemeSelected === "function") {
      onThemeSelected();
    }
  }

  return (
    <select
      className="theme-dropdown"
      aria-label="Select Theme"
      value={themeName}
      onChange={handleChange}
    >
      <option value="theme1">Theme 1 - Minimalist</option>
      <option value="theme2">Theme 2 - Dark Sidebar</option>
      <option value="theme3">Theme 3 - Colorful Grid</option>
    </select>
  );
}
