"use client";

import { useMemo } from "react";
import { useTheme } from "./useTheme";

export function useThemeColors() {
  const { resolvedTheme } = useTheme();

  const colors = useMemo(
    () => ({
      text: {
        primary: resolvedTheme === "dark" ? "text-white" : "text-gray-900",
        secondary: resolvedTheme === "dark" ? "text-gray-300" : "text-gray-700",
        accent: resolvedTheme === "dark" ? "text-red-400" : "text-blue-600",
      },
      background: {
        primary: resolvedTheme === "dark" ? "bg-gray-900" : "bg-white",
        secondary: resolvedTheme === "dark" ? "bg-gray-800" : "bg-gray-100",
      },
      border: {
        primary:
          resolvedTheme === "dark" ? "border-gray-700" : "border-gray-200",
      },
    }),
    [resolvedTheme]
  );

  return colors;
}
