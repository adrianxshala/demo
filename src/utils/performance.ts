// Performance monitoring utilities
export const performanceMonitor = {
  // Track component re-renders in development
  trackRender: (componentName: string) => {
    if (process.env.NODE_ENV === "development") {
      console.log(`🔄 ${componentName} rendered at:`, new Date().toISOString());
    }
  },

  // Measure function execution time
  measureTime: <T>(fn: () => T, label: string): T => {
    const start = performance.now();
    const result = fn();
    const end = performance.now();

    if (process.env.NODE_ENV === "development") {
      console.log(`⏱️ ${label} took: ${(end - start).toFixed(2)}ms`);
    }

    return result;
  },

  // Debounce function for performance
  debounce: <T extends (...args: unknown[]) => unknown>(
    func: T,
    wait: number
  ): ((...args: Parameters<T>) => void) => {
    let timeout: NodeJS.Timeout;
    return (...args: Parameters<T>) => {
      clearTimeout(timeout);
      timeout = setTimeout(() => func(...args), wait);
    };
  },

  // Throttle function for performance
  throttle: <T extends (...args: unknown[]) => unknown>(
    func: T,
    limit: number
  ): ((...args: Parameters<T>) => void) => {
    let inThrottle: boolean;
    return (...args: Parameters<T>) => {
      if (!inThrottle) {
        func(...args);
        inThrottle = true;
        setTimeout(() => (inThrottle = false), limit);
      }
    };
  },
};
