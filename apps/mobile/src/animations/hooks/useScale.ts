import { useEffect } from "react";
import {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  withSpring,
} from "react-native-reanimated";

interface UseScaleOptions {
  duration?: number;
  delay?: number;
  from?: number;
  to?: number;
  useSpring?: boolean;
}

export const useScale = (options: UseScaleOptions = {}) => {
  const {
    duration = 600,
    delay = 0,
    from = 0,
    to = 1,
    useSpring: shouldUseSpring = true,
  } = options;

  const scale = useSharedValue(from);
  const opacity = useSharedValue(0);

  useEffect(() => {
    const animationConfig = shouldUseSpring
      ? withSpring(to, { damping: 15, stiffness: 150 })
      : withTiming(to, { duration });

    scale.value = withDelay(delay, animationConfig);
    opacity.value = withDelay(delay, withTiming(1, { duration: duration / 2 }));
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  return animatedStyle;
};

export default useScale;
