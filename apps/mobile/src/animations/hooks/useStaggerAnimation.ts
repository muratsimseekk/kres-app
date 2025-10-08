import { useEffect } from "react";
import {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
} from "react-native-reanimated";

interface UseStaggerAnimationOptions {
  index: number;
  staggerDelay?: number;
  duration?: number;
  direction?: "left" | "right" | "top" | "bottom";
  distance?: number;
}

export const useStaggerAnimation = (options: UseStaggerAnimationOptions) => {
  const {
    index,
    staggerDelay = 100,
    duration = 600,
    direction = "bottom",
    distance = 50,
  } = options;

  const translateX = useSharedValue(
    direction === "left" ? -distance : direction === "right" ? distance : 0
  );
  const translateY = useSharedValue(
    direction === "top" ? -distance : direction === "bottom" ? distance : 0
  );
  const opacity = useSharedValue(0);

  useEffect(() => {
    const delay = index * staggerDelay;

    translateX.value = withDelay(delay, withTiming(0, { duration }));
    translateY.value = withDelay(delay, withTiming(0, { duration }));
    opacity.value = withDelay(delay, withTiming(1, { duration: duration / 2 }));
  }, [index]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
    ],
    opacity: opacity.value,
  }));

  return animatedStyle;
};

export default useStaggerAnimation;
