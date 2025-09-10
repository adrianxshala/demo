"use client";

import React, { memo } from "react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { useThemeColors } from "@/hooks/useThemeColors";

const Home = memo(() => {
  const colors = useThemeColors();
  return (
    <div
      className={`min-h-screen ${colors.background.primary} transition-colors`}
    >
      <div className="container mx-auto px-4 py-8">
        <h1 className={`text-4xl font-bold ${colors.text.primary} mb-8`}>
          Dark Mode Demo
        </h1>

        <div className="mb-8">
          <ThemeToggle />
        </div>

        <div className="space-y-4">
          <p className={`text-lg ${colors.text.secondary}`}>
            This text changes color when you toggle dark mode!
          </p>

          <p className="text-gray-600 dark:text-gray-400">
            The background and text colors are controlled by the theme context.
          </p>

          <div className={`p-4 ${colors.background.secondary} rounded-lg`}>
            <p
              className={`transition-colors duration-300 ${colors.text.accent}`}
            >
              This is a card with different colors in light and dark mode.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
});

Home.displayName = "Home";

export default Home;
