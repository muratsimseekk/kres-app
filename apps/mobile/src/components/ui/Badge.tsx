import React from "react";
import { View, Text, StyleSheet, ViewStyle } from "react-native";
import { theme } from "../../theme";

export interface BadgeProps {
  variant?: "primary" | "secondary" | "success" | "warning" | "error" | "info";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
  style?: ViewStyle;
}

export const Badge: React.FC<BadgeProps> = ({
  variant = "primary",
  size = "md",
  children,
  style,
}) => {
  return (
    <View style={[styles.base, styles[variant], styles[`size_${size}`], style]}>
      <Text style={[styles.text, styles[`textSize_${size}`]]}>{children}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  base: {
    borderRadius: theme.borderRadius.full,
    paddingHorizontal: theme.spacing[2],
    paddingVertical: theme.spacing[1],
    alignSelf: "flex-start",
  },

  // Variants
  primary: {
    backgroundColor: theme.colors.primary[100],
  },
  secondary: {
    backgroundColor: theme.colors.secondary[100],
  },
  success: {
    backgroundColor: theme.colors.success[100],
  },
  warning: {
    backgroundColor: theme.colors.warning[100],
  },
  error: {
    backgroundColor: theme.colors.error[100],
  },
  info: {
    backgroundColor: theme.colors.primary[50],
  },

  // Sizes
  size_sm: {
    paddingHorizontal: theme.spacing[2],
    paddingVertical: 2,
  },
  size_md: {
    paddingHorizontal: theme.spacing[3],
    paddingVertical: theme.spacing[1],
  },
  size_lg: {
    paddingHorizontal: theme.spacing[4],
    paddingVertical: theme.spacing[2],
  },

  // Text
  text: {
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.text.primary,
  },
  textSize_sm: {
    fontSize: theme.typography.sizes.xs,
  },
  textSize_md: {
    fontSize: theme.typography.sizes.sm,
  },
  textSize_lg: {
    fontSize: theme.typography.sizes.base,
  },
});

export default Badge;
