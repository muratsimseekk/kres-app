import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { theme } from "../../theme";
import { Button } from "../../components/ui";

interface HowItWorksScreenProps {
  onNext: () => void;
  onBack: () => void;
}

export const HowItWorksScreen: React.FC<HowItWorksScreenProps> = ({
  onNext,
  onBack,
}) => {
  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Sistem Nasıl Çalışır?</Text>
          <Text style={styles.subtitle}>Üç adımda kolay iletişim ve takip</Text>
        </View>

        {/* Features */}
        <View style={styles.features}>
          {/* Feature 1 */}
          <View style={styles.featureCard}>
            <View
              style={[
                styles.iconCircle,
                { backgroundColor: theme.colors.primary[100] },
              ]}
            >
              <Text style={styles.icon}>👥</Text>
            </View>
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>Veli - Öğretmen - Öğrenci</Text>
              <Text style={styles.featureDescription}>
                Platform üzerinde veliler çocuklarının gelişimini takip eder,
                öğretmenler ise günlük raporlar paylaşır.
              </Text>
            </View>
          </View>

          {/* Feature 2 */}
          <View style={styles.featureCard}>
            <View
              style={[
                styles.iconCircle,
                { backgroundColor: theme.colors.secondary[100] },
              ]}
            >
              <Text style={styles.icon}>📝</Text>
            </View>
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>Anlık Raporlama</Text>
              <Text style={styles.featureDescription}>
                Öğretmenler öğrenciler hakkında anlık notlar ve raporlar
                oluşturur. Veliler bu raporları anında görür.
              </Text>
            </View>
          </View>

          {/* Feature 3 */}
          <View style={styles.featureCard}>
            <View
              style={[
                styles.iconCircle,
                { backgroundColor: theme.colors.success[100] },
              ]}
            >
              <Text style={styles.icon}>🔔</Text>
            </View>
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>Bildirimler</Text>
              <Text style={styles.featureDescription}>
                Yeni rapor, mesaj veya duyuru geldiğinde anında bildirim
                alırsınız. Hiçbir şeyi kaçırmazsınız.
              </Text>
            </View>
          </View>

          {/* Feature 4 */}
          <View style={styles.featureCard}>
            <View
              style={[
                styles.iconCircle,
                { backgroundColor: theme.colors.accent[100] },
              ]}
            >
              <Text style={styles.icon}>📊</Text>
            </View>
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>Gelişim Takibi</Text>
              <Text style={styles.featureDescription}>
                Çocuğunuzun akademik ve sosyal gelişimini grafikler ve
                raporlarla detaylı takip edin.
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Actions */}
      <View style={styles.bottomActions}>
        <Button
          variant="outline"
          size="lg"
          onPress={onBack}
          style={styles.backButton}
        >
          Geri
        </Button>
        <Button
          variant="primary"
          size="lg"
          onPress={onNext}
          style={styles.nextButton}
        >
          Devam
        </Button>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background.light,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: theme.spacing[6],
    paddingTop: theme.spacing[8],
    paddingBottom: theme.spacing[24],
  },
  header: {
    marginBottom: theme.spacing[8],
  },
  title: {
    ...theme.typography.styles.h2,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[2],
  },
  subtitle: {
    ...theme.typography.styles.bodyLarge,
    color: theme.colors.text.secondary,
  },
  features: {},
  featureCard: {
    flexDirection: "row",
    padding: theme.spacing[4],
    backgroundColor: theme.colors.background.muted,
    borderRadius: theme.borderRadius.lg,
    ...theme.shadows.sm,
    marginBottom: theme.spacing[4],
  },
  iconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    marginRight: theme.spacing[3],
  },
  icon: {
    fontSize: 28,
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    ...theme.typography.styles.h5,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[1],
  },
  featureDescription: {
    ...theme.typography.styles.bodySmall,
    color: theme.colors.text.secondary,
    lineHeight: 20,
  },
  bottomActions: {
    flexDirection: "row",
    paddingHorizontal: theme.spacing[6],
    paddingVertical: theme.spacing[4],
    backgroundColor: theme.colors.background.light,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border.light,
  },
  backButton: {
    flex: 1,
    marginRight: theme.spacing[3],
  },
  nextButton: {
    flex: 2,
  },
});

export default HowItWorksScreen;
