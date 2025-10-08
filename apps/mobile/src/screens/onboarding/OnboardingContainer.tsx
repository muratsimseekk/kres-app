import React, { useState, useRef } from "react";
import { View, StyleSheet, Animated, Dimensions } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { theme } from "../../theme";
import WelcomeScreen from "./WelcomeScreen";
import HowItWorksScreen from "./HowItWorksScreen";
import FeaturesScreen from "./FeaturesScreen";
import RoleSelectionScreen from "./RoleSelectionScreen";

const { width } = Dimensions.get("window");

interface OnboardingContainerProps {
  onComplete: (role: "parent" | "teacher") => void;
}

export const OnboardingContainer: React.FC<OnboardingContainerProps> = ({
  onComplete,
}) => {
  const [currentStep, setCurrentStep] = useState(0);
  const fadeAnim = useRef(new Animated.Value(1)).current;

  const animateTransition = (callback: () => void) => {
    Animated.sequence([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start();

    setTimeout(callback, 150);
  };

  const handleNext = () => {
    if (currentStep < 3) {
      animateTransition(() => setCurrentStep(currentStep + 1));
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      animateTransition(() => setCurrentStep(currentStep - 1));
    }
  };

  const handleRoleSelect = (role: "parent" | "teacher") => {
    onComplete(role);
  };

  const renderScreen = () => {
    switch (currentStep) {
      case 0:
        return <WelcomeScreen onNext={handleNext} />;
      case 1:
        return <HowItWorksScreen onNext={handleNext} onBack={handleBack} />;
      case 2:
        return <FeaturesScreen onNext={handleNext} onBack={handleBack} />;
      case 3:
        return (
          <RoleSelectionScreen
            onSelectRole={handleRoleSelect}
            onBack={handleBack}
          />
        );
      default:
        return <WelcomeScreen onNext={handleNext} />;
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
        {renderScreen()}
      </Animated.View>

      {/* Progress Indicator */}
      {currentStep > 0 && (
        <View style={styles.progressContainer}>
          {[0, 1, 2, 3].map((index) => (
            <View
              key={index}
              style={[
                styles.progressDot,
                index === currentStep && styles.progressDotActive,
              ]}
            />
          ))}
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background.light,
  },
  content: {
    flex: 1,
  },
  progressContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: theme.spacing[4],
  },
  progressDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: theme.colors.neutral[300],
    marginHorizontal: theme.spacing[1],
  },
  progressDotActive: {
    width: 24,
    backgroundColor: theme.colors.primary[500],
  },
});

export default OnboardingContainer;
