import React from "react";
import { Pressable, PressableProps } from "react-native";
import Animated from "react-native-reanimated";
import { usePressAnimation } from "../hooks";

const AnimatedPressableComponent = Animated.createAnimatedComponent(Pressable);

interface AnimatedPressableProps extends PressableProps {
  scale?: number;
  children: React.ReactNode;
}

export const AnimatedPressable: React.FC<AnimatedPressableProps> = ({
  scale = 0.95,
  children,
  onPressIn: customOnPressIn,
  onPressOut: customOnPressOut,
  style,
  ...props
}) => {
  const { animatedStyle, onPressIn, onPressOut } = usePressAnimation({ scale });

  const handlePressIn = (e: any) => {
    onPressIn();
    customOnPressIn?.(e);
  };

  const handlePressOut = (e: any) => {
    onPressOut();
    customOnPressOut?.(e);
  };

  return (
    <AnimatedPressableComponent
      style={[style, animatedStyle]}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      {...props}
    >
      {children}
    </AnimatedPressableComponent>
  );
};

export default AnimatedPressable;
