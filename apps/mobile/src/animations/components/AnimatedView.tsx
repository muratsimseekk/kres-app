import React from "react";
import Animated from "react-native-reanimated";
import { ViewProps } from "react-native";
import { useFadeIn, useSlideIn, useScale } from "../hooks";

interface AnimatedViewProps extends ViewProps {
  animation?: "fade" | "slide" | "scale";
  direction?: "left" | "right" | "top" | "bottom";
  delay?: number;
  duration?: number;
  useSpring?: boolean;
  children: React.ReactNode;
}

export const AnimatedView: React.FC<AnimatedViewProps> = ({
  animation = "fade",
  direction = "bottom",
  delay = 0,
  duration = 600,
  useSpring = false,
  children,
  style,
  ...props
}) => {
  let animatedStyle;

  switch (animation) {
    case "fade":
      animatedStyle = useFadeIn({ duration, delay });
      break;
    case "slide":
      animatedStyle = useSlideIn({ duration, delay, direction, useSpring });
      break;
    case "scale":
      animatedStyle = useScale({ duration, delay, useSpring });
      break;
    default:
      animatedStyle = useFadeIn({ duration, delay });
  }

  return (
    <Animated.View style={[style, animatedStyle]} {...props}>
      {children}
    </Animated.View>
  );
};

export default AnimatedView;
