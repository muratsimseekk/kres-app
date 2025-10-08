import { useEffect } from "react";
import {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  withSpring,
} from "react-native-reanimated";

interface UseSlideInOptions {
  duration?: number;
  delay?: number;
  from?: number;
  to?: number;
  direction?: "left" | "right" | "top" | "bottom";
  useSpring?: boolean;
}

export const useSlideIn = (options: UseSlideInOptions = {}) => {
  const {
    duration = 600,
    delay = 0,
    from = 100,
    to = 0,
    direction = "bottom",
    useSpring: shouldUseSpring = false,
  } = options;

  const translateX = useSharedValue(
    direction === "left" ? -from : direction === "right" ? from : 0
  );
  const translateY = useSharedValue(
    direction === "top" ? -from : direction === "bottom" ? from : 0
  );
  const opacity = useSharedValue(0);

  useEffect(() => {
    const animationConfig = shouldUseSpring
      ? withSpring(to)
      : withTiming(to, { duration });

    translateX.value = withDelay(delay, animationConfig);
    translateY.value = withDelay(delay, animationConfig);
    opacity.value = withDelay(delay, withTiming(1, { duration: duration / 2 }));
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
    ],
    opacity: opacity.value,
  }));

  return animatedStyle;
};

export default useSlideIn;
