import React from "react";
import { View, ViewProps } from "react-native";
import Animated from "react-native-reanimated";
import { useStaggerAnimation } from "../hooks";

interface AnimatedListProps extends ViewProps {
  children: React.ReactNode;
  staggerDelay?: number;
  duration?: number;
  direction?: "left" | "right" | "top" | "bottom";
  distance?: number;
}

interface AnimatedListItemProps {
  index: number;
  staggerDelay?: number;
  duration?: number;
  direction?: "left" | "right" | "top" | "bottom";
  distance?: number;
  children: React.ReactNode;
}

export const AnimatedListItem: React.FC<AnimatedListItemProps> = ({
  index,
  staggerDelay = 100,
  duration = 600,
  direction = "bottom",
  distance = 50,
  children,
}) => {
  const animatedStyle = useStaggerAnimation({
    index,
    staggerDelay,
    duration,
    direction,
    distance,
  });

  return <Animated.View style={animatedStyle}>{children}</Animated.View>;
};

export const AnimatedList: React.FC<AnimatedListProps> = ({
  children,
  staggerDelay = 100,
  duration = 600,
  direction = "bottom",
  distance = 50,
  style,
  ...props
}) => {
  const childrenArray = React.Children.toArray(children);

  return (
    <View style={style} {...props}>
      {childrenArray.map((child, index) => (
        <AnimatedListItem
          key={index}
          index={index}
          staggerDelay={staggerDelay}
          duration={duration}
          direction={direction}
          distance={distance}
        >
          {child}
        </AnimatedListItem>
      ))}
    </View>
  );
};

export default AnimatedList;
