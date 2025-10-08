import { useEffect } from "react";
import {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
} from "react-native-reanimated";

interface UseFadeInOptions {
  duration?: number;
  delay?: number;
  from?: number;
  to?: number;
}

export const useFadeIn = (options: UseFadeInOptions = {}) => {
  const { duration = 600, delay = 0, from = 0, to = 1 } = options;

  const opacity = useSharedValue(from);

  useEffect(() => {
    opacity.value = withDelay(delay, withTiming(to, { duration }));
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return animatedStyle;
};

export default useFadeIn;
