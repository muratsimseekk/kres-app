/**
 * 🎨 Kres App Design System - Color Palette
 * Modern, accessible, and education-focused color system
 */

export const colors = {
  // Primary - Warm, trustworthy blue
  primary: {
    50: "#EEF2FF",
    100: "#E0E7FF",
    200: "#C7D2FE",
    300: "#A5B4FC",
    400: "#818CF8",
    500: "#6366F1", // Main primary
    600: "#4F46E5",
    700: "#4338CA",
    800: "#3730A3",
    900: "#312E81",
  },

  // Secondary - Friendly purple
  secondary: {
    50: "#FAF5FF",
    100: "#F3E8FF",
    200: "#E9D5FF",
    300: "#D8B4FE",
    400: "#C084FC",
    500: "#A855F7", // Main secondary
    600: "#9333EA",
    700: "#7E22CE",
    800: "#6B21A8",
    900: "#581C87",
  },

  // Accent - Energetic orange
  accent: {
    50: "#FFF7ED",
    100: "#FFEDD5",
    200: "#FED7AA",
    300: "#FDBA74",
    400: "#FB923C",
    500: "#F97316", // Main accent
    600: "#EA580C",
    700: "#C2410C",
    800: "#9A3412",
    900: "#7C2D12",
  },

  // Success - Fresh green
  success: {
    50: "#F0FDF4",
    100: "#DCFCE7",
    200: "#BBF7D0",
    300: "#86EFAC",
    400: "#4ADE80",
    500: "#22C55E", // Main success
    600: "#16A34A",
    700: "#15803D",
    800: "#166534",
    900: "#14532D",
  },

  // Warning - Attention yellow
  warning: {
    50: "#FFFBEB",
    100: "#FEF3C7",
    200: "#FDE68A",
    300: "#FCD34D",
    400: "#FBBF24",
    500: "#F59E0B", // Main warning
    600: "#D97706",
    700: "#B45309",
    800: "#92400E",
    900: "#78350F",
  },

  // Error - Clear red
  error: {
    50: "#FEF2F2",
    100: "#FEE2E2",
    200: "#FECACA",
    300: "#FCA5A5",
    400: "#F87171",
    500: "#EF4444", // Main error
    600: "#DC2626",
    700: "#B91C1C",
    800: "#991B1B",
    900: "#7F1D1D",
  },

  // Neutral - Balanced grays
  neutral: {
    50: "#FAFAFA",
    100: "#F5F5F5",
    200: "#E5E5E5",
    300: "#D4D4D4",
    400: "#A3A3A3",
    500: "#737373",
    600: "#525252",
    700: "#404040",
    800: "#262626",
    900: "#171717",
    950: "#0A0A0A",
  },

  // Semantic colors
  background: {
    light: "#FFFFFF",
    dark: "#0F172A",
    muted: "#F8FAFC",
  },

  text: {
    primary: "#0F172A",
    secondary: "#64748B",
    tertiary: "#94A3B8",
    inverse: "#FFFFFF",
  },

  border: {
    light: "#E2E8F0",
    medium: "#CBD5E1",
    dark: "#94A3B8",
  },

  // Gradient presets
  gradients: {
    primary: ["#6366F1", "#8B5CF6"],
    secondary: ["#A855F7", "#EC4899"],
    warm: ["#F97316", "#FB923C"],
    cool: ["#06B6D4", "#3B82F6"],
    sunset: ["#F97316", "#EC4899", "#8B5CF6"],
    ocean: ["#06B6D4", "#3B82F6", "#6366F1"],
  },

  // Role-specific colors
  roles: {
    parent: {
      main: "#6366F1",
      light: "#A5B4FC",
      bg: "#EEF2FF",
    },
    teacher: {
      main: "#A855F7",
      light: "#D8B4FE",
      bg: "#FAF5FF",
    },
    student: {
      main: "#22C55E",
      light: "#86EFAC",
      bg: "#F0FDF4",
    },
  },

  // Note categories
  noteCategories: {
    success: "#22C55E",
    warning: "#F59E0B",
    info: "#3B82F6",
    achievement: "#8B5CF6",
    behavior: "#F97316",
    health: "#EC4899",
  },
} as const;

export type ColorPalette = typeof colors;
export type ColorName = keyof typeof colors;
