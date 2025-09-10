# Theme System

This directory contains the theme management system for the application.

## Files

- `ThemeContext.tsx` - Main theme context and provider
- `index.ts` - Export file for easy imports

## Usage

### ThemeProvider

Wrap your app with the ThemeProvider in your root layout:

```tsx
import { ThemeProvider } from "@/contexts/ThemeContext";

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider defaultTheme="system" storageKey="demo-theme">
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
```

### useTheme Hook

Use the theme hook in your components:

```tsx
import { useTheme } from "@/hooks/useTheme";

function MyComponent() {
  const { theme, setTheme, resolvedTheme } = useTheme();

  return (
    <div>
      <p>Current theme: {theme}</p>
      <p>Resolved theme: {resolvedTheme}</p>
      <button onClick={() => setTheme("dark")}>Switch to Dark</button>
    </div>
  );
}
```

## Theme Types

- `light` - Light mode
- `dark` - Dark mode
- `system` - Follows system preference

## Features

- ✅ Persistent theme storage in localStorage
- ✅ System theme detection and updates
- ✅ Hydration-safe implementation
- ✅ TypeScript support
- ✅ Automatic class management on document root
