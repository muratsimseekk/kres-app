import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { theme } from "../../theme";
import { Button } from "../../components/ui";

const { width, height } = Dimensions.get("window");

interface WelcomeScreenProps {
  onNext: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onNext }) => {
  return (
    <LinearGradient
      colors={[theme.colors.primary[500], theme.colors.secondary[500]]}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <View style={styles.content}>
        {/* Logo Area */}
        <View style={styles.logoContainer}>
          <View style={styles.logoCircle}>
            <Text style={styles.logoText}>🎓</Text>
          </View>
          <Text style={styles.appName}>Kres App</Text>
          <Text style={styles.tagline}>Eğitim ve İletişim Platformu</Text>
        </View>

        {/* Main Content */}
        <View style={styles.mainContent}>
          <Text style={styles.title}>Hoş Geldiniz!</Text>
          <Text style={styles.description}>
            Kreş yönetimi ve veli-öğretmen iletişimini kolaylaştıran modern
            platformunuz
          </Text>

          {/* Feature Pills */}
          <View style={styles.features}>
            <View style={styles.featurePill}>
              <Text style={styles.featurePillText}>📱 Anlık Bildirimler</Text>
            </View>
            <View style={styles.featurePill}>
              <Text style={styles.featurePillText}>📊 Gelişim Takibi</Text>
            </View>
            <View style={styles.featurePill}>
              <Text style={styles.featurePillText}>💬 Kolay İletişim</Text>
            </View>
          </View>
        </View>

        {/* Bottom Actions */}
        <View style={styles.bottomActions}>
          <Button
            variant="primary"
            size="lg"
            fullWidth
            onPress={onNext}
            style={styles.button}
          >
            Başlayalım
          </Button>
        </View>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: theme.spacing[6],
    paddingVertical: theme.spacing[8],
    justifyContent: "space-between",
  },
  logoContainer: {
    alignItems: "center",
    marginTop: theme.spacing[12],
  },
  logoCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: theme.spacing[4],
  },
  logoText: {
    fontSize: 64,
  },
  appName: {
    ...theme.typography.styles.h1,
    color: theme.colors.text.inverse,
    marginBottom: theme.spacing[2],
  },
  tagline: {
    ...theme.typography.styles.body,
    color: "rgba(255, 255, 255, 0.9)",
  },
  mainContent: {
    alignItems: "center",
  },
  title: {
    ...theme.typography.styles.h2,
    color: theme.colors.text.inverse,
    marginBottom: theme.spacing[3],
    textAlign: "center",
  },
  description: {
    ...theme.typography.styles.bodyLarge,
    color: "rgba(255, 255, 255, 0.9)",
    textAlign: "center",
    lineHeight: 28,
    marginBottom: theme.spacing[6],
  },
  features: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    marginHorizontal: -theme.spacing[1],
  },
  featurePill: {
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    paddingHorizontal: theme.spacing[4],
    paddingVertical: theme.spacing[2],
    borderRadius: theme.borderRadius.full,
    margin: theme.spacing[1],
  },
  featurePillText: {
    ...theme.typography.styles.bodySmall,
    color: theme.colors.text.inverse,
    fontWeight: theme.typography.weights.medium,
  },
  bottomActions: {
    marginBottom: theme.spacing[4],
  },
  button: {
    backgroundColor: theme.colors.text.inverse,
  },
});

export default WelcomeScreen;
