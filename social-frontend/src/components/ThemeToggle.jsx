import React from "react";
import useThemeStore from "../stores/useThemeStore";
import "./../styles/theme-toggle.css";

export default function ThemeToggle() {
  const theme = useThemeStore((s) => s.theme);
  const toggle = useThemeStore((s) => s.toggle);

  return (
    <button
      aria-label="Toggle theme"
      className={`theme-toggle ${theme === "dark" ? "is-dark" : "is-light"}`}
      onClick={toggle}
      title="Toggle theme"
    >
      <span className="sun">☀️</span>
      <span className="moon">🌙</span>
      <span className="knob" />
    </button>
  );
}
