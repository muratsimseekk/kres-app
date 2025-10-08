import { Dimensions, Platform, PixelRatio } from "react-native";

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");

// Breakpoints (mobile-first approach)
export const breakpoints = {
  xs: 0,
  sm: 375,
  md: 768,
  lg: 1024,
  xl: 1280,
};

// Device type detection
export const isSmallDevice = SCREEN_WIDTH < breakpoints.sm;
export const isMediumDevice =
  SCREEN_WIDTH >= breakpoints.sm && SCREEN_WIDTH < breakpoints.md;
export const isLargeDevice =
  SCREEN_WIDTH >= breakpoints.md && SCREEN_WIDTH < breakpoints.lg;
export const isExtraLargeDevice = SCREEN_WIDTH >= breakpoints.lg;

export const isTablet = SCREEN_WIDTH >= breakpoints.md;
export const isPhone = SCREEN_WIDTH < breakpoints.md;

// Platform checks
export const isIOS = Platform.OS === "ios";
export const isAndroid = Platform.OS === "android";
export const isWeb = Platform.OS === "web";

// Screen dimensions
export const screenWidth = SCREEN_WIDTH;
export const screenHeight = SCREEN_HEIGHT;

// Responsive scaling functions
const baseWidth = 375; // iPhone SE/8 width
const baseHeight = 667; // iPhone SE/8 height

/**
 * Scales a value based on screen width
 * @param size - The size to scale
 * @returns Scaled size
 */
export const scaleWidth = (size: number): number => {
  return (SCREEN_WIDTH / baseWidth) * size;
};

/**
 * Scales a value based on screen height
 * @param size - The size to scale
 * @returns Scaled size
 */
export const scaleHeight = (size: number): number => {
  return (SCREEN_HEIGHT / baseHeight) * size;
};

/**
 * Scales font size based on screen width and pixel ratio
 * @param size - The font size to scale
 * @returns Scaled font size
 */
export const scaleFontSize = (size: number): number => {
  const scale = SCREEN_WIDTH / baseWidth;
  const newSize = size * scale;
  return Math.round(PixelRatio.roundToNearestPixel(newSize));
};

/**
 * Moderately scales a value (less aggressive than scaleWidth)
 * @param size - The size to scale
 * @param factor - Scaling factor (default: 0.5)
 * @returns Scaled size
 */
export const moderateScale = (size: number, factor: number = 0.5): number => {
  return size + (scaleWidth(size) - size) * factor;
};

/**
 * Returns different values based on screen size
 * @param values - Object with breakpoint keys and values
 * @returns Value for current screen size
 */
export const responsive = <T>(values: {
  xs?: T;
  sm?: T;
  md?: T;
  lg?: T;
  xl?: T;
  default: T;
}): T => {
  if (SCREEN_WIDTH >= breakpoints.xl && values.xl !== undefined) {
    return values.xl;
  }
  if (SCREEN_WIDTH >= breakpoints.lg && values.lg !== undefined) {
    return values.lg;
  }
  if (SCREEN_WIDTH >= breakpoints.md && values.md !== undefined) {
    return values.md;
  }
  if (SCREEN_WIDTH >= breakpoints.sm && values.sm !== undefined) {
    return values.sm;
  }
  if (values.xs !== undefined) {
    return values.xs;
  }
  return values.default;
};

/**
 * Returns spacing value based on screen size
 * @param base - Base spacing value
 * @returns Responsive spacing
 */
export const responsiveSpacing = (base: number): number => {
  return responsive({
    xs: base,
    sm: base,
    md: base * 1.25,
    lg: base * 1.5,
    xl: base * 1.75,
    default: base,
  });
};

/**
 * Returns font size based on screen size
 * @param base - Base font size
 * @returns Responsive font size
 */
export const responsiveFontSize = (base: number): number => {
  return responsive({
    xs: scaleFontSize(base * 0.9),
    sm: scaleFontSize(base),
    md: scaleFontSize(base * 1.1),
    lg: scaleFontSize(base * 1.2),
    xl: scaleFontSize(base * 1.3),
    default: scaleFontSize(base),
  });
};

/**
 * Returns number of columns for grid layout based on screen size
 * @returns Number of columns
 */
export const getGridColumns = (): number => {
  return responsive({
    xs: 2,
    sm: 2,
    md: 3,
    lg: 4,
    xl: 5,
    default: 2,
  });
};

/**
 * Returns card width for horizontal scroll based on screen size
 * @returns Card width
 */
export const getCardWidth = (): number => {
  return responsive({
    xs: SCREEN_WIDTH * 0.7,
    sm: SCREEN_WIDTH * 0.65,
    md: SCREEN_WIDTH * 0.4,
    lg: SCREEN_WIDTH * 0.3,
    xl: SCREEN_WIDTH * 0.25,
    default: SCREEN_WIDTH * 0.7,
  });
};

/**
 * Returns safe padding for notched devices
 * @returns Safe padding
 */
export const getSafePadding = () => {
  return {
    top: isIOS ? 44 : 0,
    bottom: isIOS ? 34 : 0,
  };
};

export default {
  breakpoints,
  isSmallDevice,
  isMediumDevice,
  isLargeDevice,
  isExtraLargeDevice,
  isTablet,
  isPhone,
  isIOS,
  isAndroid,
  isWeb,
  screenWidth,
  screenHeight,
  scaleWidth,
  scaleHeight,
  scaleFontSize,
  moderateScale,
  responsive,
  responsiveSpacing,
  responsiveFontSize,
  getGridColumns,
  getCardWidth,
  getSafePadding,
};
