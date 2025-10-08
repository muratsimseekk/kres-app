import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  ViewStyle,
  ImageSourcePropType,
} from "react-native";
import { theme } from "../../theme";

export interface AvatarProps {
  size?: "sm" | "md" | "lg" | "xl" | number;
  source?: ImageSourcePropType;
  name?: string;
  style?: ViewStyle;
  badge?: React.ReactNode;
}

export const Avatar: React.FC<AvatarProps> = ({
  size = "md",
  source,
  name,
  style,
  badge,
}) => {
  const getInitials = (name?: string) => {
    if (!name) return "?";
    const parts = name.split(" ");
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  const avatarSize = typeof size === "number" ? size : sizeMap[size];

  return (
    <View style={[styles.container, style]}>
      <View
        style={[
          styles.avatar,
          {
            width: avatarSize,
            height: avatarSize,
            borderRadius: avatarSize / 2,
          },
        ]}
      >
        {source ? (
          <Image
            source={source}
            style={[
              styles.image,
              {
                width: avatarSize,
                height: avatarSize,
                borderRadius: avatarSize / 2,
              },
            ]}
          />
        ) : (
          <View
            style={[
              styles.placeholder,
              {
                width: avatarSize,
                height: avatarSize,
                borderRadius: avatarSize / 2,
              },
            ]}
          >
            <Text
              style={[
                styles.initials,
                typeof size === "string" && styles[`initialsSize_${size}`],
                typeof size === "number" && {
                  fontSize: Math.round(avatarSize / 3),
                },
              ]}
            >
              {getInitials(name)}
            </Text>
          </View>
        )}
      </View>
      {badge && <View style={styles.badge}>{badge}</View>}
    </View>
  );
};

const sizeMap = {
  sm: 32,
  md: 40,
  lg: 56,
  xl: 80,
};

const styles = StyleSheet.create({
  container: {
    position: "relative",
  },
  avatar: {
    overflow: "hidden",
  },
  image: {
    resizeMode: "cover",
  },
  placeholder: {
    backgroundColor: theme.colors.primary[100],
    alignItems: "center",
    justifyContent: "center",
  },
  initials: {
    color: theme.colors.primary[700],
    fontWeight: theme.typography.weights.semibold,
  },
  initialsSize_sm: {
    fontSize: theme.typography.sizes.xs,
  },
  initialsSize_md: {
    fontSize: theme.typography.sizes.sm,
  },
  initialsSize_lg: {
    fontSize: theme.typography.sizes.lg,
  },
  initialsSize_xl: {
    fontSize: theme.typography.sizes["2xl"],
  },
  badge: {
    position: "absolute",
    bottom: 0,
    right: 0,
  },
});

export default Avatar;
