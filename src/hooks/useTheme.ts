"use client";

import { useTheme as useThemeContext } from "@/contexts/ThemeContext";

export function useTheme() {
  return useThemeContext();
}

export type { Theme } from "@/contexts/ThemeContext";
