/**
 * 📝 Typography System
 * Hierarchical and accessible text styles
 */

export const typography = {
  // Font families
  fonts: {
    primary: "System", // iOS: SF Pro, Android: Roboto
    mono: "Courier",
  },

  // Font sizes
  sizes: {
    xs: 12,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 20,
    "2xl": 24,
    "3xl": 30,
    "4xl": 36,
    "5xl": 48,
  },

  // Font weights
  weights: {
    normal: "400" as const,
    medium: "500" as const,
    semibold: "600" as const,
    bold: "700" as const,
  },

  // Line heights
  lineHeights: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.75,
  },

  // Letter spacing
  letterSpacing: {
    tight: -0.5,
    normal: 0,
    wide: 0.5,
  },

  // Predefined text styles
  styles: {
    h1: {
      fontSize: 36,
      fontWeight: "700" as const,
      lineHeight: 43,
      letterSpacing: -0.5,
    },
    h2: {
      fontSize: 30,
      fontWeight: "700" as const,
      lineHeight: 36,
      letterSpacing: -0.5,
    },
    h3: {
      fontSize: 24,
      fontWeight: "600" as const,
      lineHeight: 31,
    },
    h4: {
      fontSize: 20,
      fontWeight: "600" as const,
      lineHeight: 28,
    },
    h5: {
      fontSize: 18,
      fontWeight: "600" as const,
      lineHeight: 25,
    },
    h6: {
      fontSize: 16,
      fontWeight: "600" as const,
      lineHeight: 24,
    },
    body: {
      fontSize: 16,
      fontWeight: "400" as const,
      lineHeight: 24,
    },
    bodyLarge: {
      fontSize: 18,
      fontWeight: "400" as const,
      lineHeight: 27,
    },
    bodySmall: {
      fontSize: 14,
      fontWeight: "400" as const,
      lineHeight: 21,
    },
    caption: {
      fontSize: 12,
      fontWeight: "400" as const,
      lineHeight: 18,
    },
    button: {
      fontSize: 16,
      fontWeight: "600" as const,
      lineHeight: 19,
      letterSpacing: 0.5,
    },
    label: {
      fontSize: 14,
      fontWeight: "500" as const,
      lineHeight: 17,
    },
  },
} as const;

export type Typography = typeof typography;
