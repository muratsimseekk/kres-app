/**
 * 🎨 Kres App Design System
 * Complete theme configuration
 */

import { colors } from "./colors";
import { typography } from "./typography";
import { spacing, borderRadius, shadows } from "./spacing";

export const theme = {
  colors,
  typography,
  spacing,
  borderRadius,
  shadows,

  // Breakpoints for responsive design
  breakpoints: {
    mobile: 0,
    tablet: 640,
    desktop: 1024,
  },

  // Animation durations
  animation: {
    fast: 150,
    normal: 300,
    slow: 500,
  },

  // Z-index layers
  zIndex: {
    base: 0,
    dropdown: 1000,
    sticky: 1100,
    fixed: 1200,
    modalBackdrop: 1300,
    modal: 1400,
    popover: 1500,
    tooltip: 1600,
  },
} as const;

export type Theme = typeof theme;

// Export individual modules
export { colors } from "./colors";
export { typography } from "./typography";
export { spacing, borderRadius, shadows } from "./spacing";

// Default export
export default theme;
