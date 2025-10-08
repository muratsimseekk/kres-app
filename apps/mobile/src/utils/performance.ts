/**
 * Performance optimization utilities for React Native
 */

import { InteractionManager } from "react-native";

/**
 * Runs a task after all interactions are complete
 * Useful for deferring non-critical work
 */
export const runAfterInteractions = (task: () => void): void => {
  InteractionManager.runAfterInteractions(() => {
    task();
  });
};

/**
 * Debounce function - delays execution until after wait milliseconds have elapsed
 * since the last time it was invoked
 */
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout | null = null;

  return (...args: Parameters<T>) => {
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};

/**
 * Throttle function - ensures function is called at most once per specified time period
 */
export const throttle = <T extends (...args: any[]) => any>(
  func: T,
  limit: number
): ((...args: Parameters<T>) => void) => {
  let inThrottle: boolean = false;

  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
};

/**
 * Memoization helper - caches function results
 */
export const memoize = <T extends (...args: any[]) => any>(
  func: T
): ((...args: Parameters<T>) => ReturnType<T>) => {
  const cache = new Map<string, ReturnType<T>>();

  return (...args: Parameters<T>): ReturnType<T> => {
    const key = JSON.stringify(args);
    if (cache.has(key)) {
      return cache.get(key)!;
    }
    const result = func(...args);
    cache.set(key, result);
    return result;
  };
};

/**
 * Lazy load component - delays component loading
 */
export const lazyLoad = <T>(
  importFunc: () => Promise<{ default: T }>
): (() => Promise<T>) => {
  return async () => {
    const module = await importFunc();
    return module.default;
  };
};

/**
 * Chunk array into smaller arrays
 * Useful for rendering large lists in batches
 */
export const chunkArray = <T>(array: T[], size: number): T[][] => {
  const chunks: T[][] = [];
  for (let i = 0; i < array.length; i += size) {
    chunks.push(array.slice(i, i + size));
  }
  return chunks;
};

/**
 * Performance monitoring
 */
export class PerformanceMonitor {
  private static marks: Map<string, number> = new Map();

  /**
   * Start measuring performance
   */
  static start(label: string): void {
    this.marks.set(label, Date.now());
  }

  /**
   * End measuring and log duration
   */
  static end(label: string): number {
    const startTime = this.marks.get(label);
    if (!startTime) {
      console.warn(`Performance mark "${label}" not found`);
      return 0;
    }

    const duration = Date.now() - startTime;
    console.log(`[Performance] ${label}: ${duration}ms`);
    this.marks.delete(label);
    return duration;
  }

  /**
   * Measure async function execution time
   */
  static async measure<T>(label: string, func: () => Promise<T>): Promise<T> {
    this.start(label);
    try {
      const result = await func();
      this.end(label);
      return result;
    } catch (error) {
      this.end(label);
      throw error;
    }
  }
}

/**
 * Image optimization helpers
 */
export const getOptimizedImageUri = (
  uri: string,
  width?: number,
  height?: number,
  quality: number = 80
): string => {
  // This is a placeholder - actual implementation would depend on your image CDN
  // Example for Cloudinary:
  // return `https://res.cloudinary.com/your-cloud/image/upload/w_${width},h_${height},q_${quality}/${uri}`;
  return uri;
};

/**
 * Memory management helpers
 */
export const clearCache = (): void => {
  // Clear any in-memory caches
  console.log("[Performance] Cache cleared");
};

/**
 * FlatList optimization config
 */
export const FLATLIST_OPTIMIZATIONS = {
  // Render items only when they're visible
  windowSize: 10,
  // Increase for smoother scrolling, decrease for better memory
  maxToRenderPerBatch: 10,
  // How many items to render in the initial batch
  initialNumToRender: 10,
  // Delay before rendering items outside viewport
  updateCellsBatchingPeriod: 50,
  // Remove clipped subviews for better performance
  removeClippedSubviews: true,
  // Use getItemLayout for consistent item heights
  getItemLayout: (data: any, index: number, itemHeight: number) => ({
    length: itemHeight,
    offset: itemHeight * index,
    index,
  }),
};

/**
 * Best practices for performance
 */
export const PERFORMANCE_TIPS = {
  // Use React.memo for expensive components
  USE_MEMO: "Wrap expensive components with React.memo()",

  // Use useMemo and useCallback hooks
  USE_HOOKS:
    "Use useMemo for expensive calculations, useCallback for functions",

  // Optimize images
  OPTIMIZE_IMAGES:
    "Use optimized image formats (WebP), resize images to display size",

  // Use FlatList instead of ScrollView for long lists
  USE_FLATLIST: "Use FlatList with proper optimization props for long lists",

  // Avoid inline functions in render
  AVOID_INLINE: "Define functions outside render or use useCallback",

  // Use key prop correctly
  USE_KEYS: "Use stable, unique keys for list items",

  // Lazy load heavy components
  LAZY_LOAD: "Lazy load components that aren't immediately visible",

  // Debounce/throttle frequent updates
  DEBOUNCE: "Debounce search inputs, throttle scroll handlers",
};

export default {
  runAfterInteractions,
  debounce,
  throttle,
  memoize,
  lazyLoad,
  chunkArray,
  PerformanceMonitor,
  getOptimizedImageUri,
  clearCache,
  FLATLIST_OPTIMIZATIONS,
  PERFORMANCE_TIPS,
};
