import { useState, useEffect } from "react";
import { Dimensions, ScaledSize } from "react-native";
import {
  breakpoints,
  isTablet as isTabletDevice,
  isPhone as isPhoneDevice,
  screenWidth as initialScreenWidth,
  screenHeight as initialScreenHeight,
  responsive,
  responsiveSpacing,
  responsiveFontSize,
  getGridColumns,
  getCardWidth,
} from "../utils/responsive";

interface ResponsiveValues {
  screenWidth: number;
  screenHeight: number;
  isTablet: boolean;
  isPhone: boolean;
  isSmall: boolean;
  isMedium: boolean;
  isLarge: boolean;
  isExtraLarge: boolean;
  orientation: "portrait" | "landscape";
  responsive: typeof responsive;
  spacing: typeof responsiveSpacing;
  fontSize: typeof responsiveFontSize;
  gridColumns: number;
  cardWidth: number;
}

export const useResponsive = (): ResponsiveValues => {
  const [dimensions, setDimensions] = useState({
    window: Dimensions.get("window"),
    screen: Dimensions.get("screen"),
  });

  useEffect(() => {
    const subscription = Dimensions.addEventListener(
      "change",
      ({ window, screen }) => {
        setDimensions({ window, screen });
      }
    );

    return () => subscription?.remove();
  }, []);

  const { width, height } = dimensions.window;

  const isSmall = width < breakpoints.sm;
  const isMedium = width >= breakpoints.sm && width < breakpoints.md;
  const isLarge = width >= breakpoints.md && width < breakpoints.lg;
  const isExtraLarge = width >= breakpoints.lg;

  const isTablet = width >= breakpoints.md;
  const isPhone = width < breakpoints.md;

  const orientation = width > height ? "landscape" : "portrait";

  return {
    screenWidth: width,
    screenHeight: height,
    isTablet,
    isPhone,
    isSmall,
    isMedium,
    isLarge,
    isExtraLarge,
    orientation,
    responsive,
    spacing: responsiveSpacing,
    fontSize: responsiveFontSize,
    gridColumns: getGridColumns(),
    cardWidth: getCardWidth(),
  };
};

export default useResponsive;
