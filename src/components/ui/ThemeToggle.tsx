"use client";

import React, { useCallback, memo } from "react";
import { useTheme } from "@/hooks/useTheme";

const ThemeToggle = memo(() => {
  const { theme, setTheme, resolvedTheme } = useTheme();

  const handleToggle = useCallback(() => {
    if (theme === "light") {
      setTheme("dark");
    } else {
      setTheme("light");
    }
  }, [theme, setTheme]);

  return (
    <button
      onClick={handleToggle}
      className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
    >
      {resolvedTheme === "dark" ? "Light Mode" : "Dark Mode"}
    </button>
  );
});

ThemeToggle.displayName = "ThemeToggle";

export { ThemeToggle };
export default ThemeToggle;
