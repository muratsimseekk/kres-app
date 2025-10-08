import {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from "react-native-reanimated";
import { GestureResponderEvent } from "react-native";

interface UsePressAnimationOptions {
  scale?: number;
}

export const usePressAnimation = (options: UsePressAnimationOptions = {}) => {
  const { scale = 0.95 } = options;

  const pressed = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pressed.value }],
  }));

  const onPressIn = () => {
    pressed.value = withSpring(scale, { damping: 15, stiffness: 400 });
  };

  const onPressOut = () => {
    pressed.value = withSpring(1, { damping: 15, stiffness: 400 });
  };

  return {
    animatedStyle,
    onPressIn,
    onPressOut,
  };
};

export default usePressAnimation;
