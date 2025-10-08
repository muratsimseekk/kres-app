import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { theme } from "../../theme";
import { Button, Badge } from "../../components/ui";

interface FeaturesScreenProps {
  onNext: () => void;
  onBack: () => void;
}

export const FeaturesScreen: React.FC<FeaturesScreenProps> = ({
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
          <Badge variant="primary" size="md">
            Özellikler
          </Badge>
          <Text style={styles.title}>Neler Yapabilirsiniz?</Text>
          <Text style={styles.subtitle}>Platform'un sunduğu tüm imkanlar</Text>
        </View>

        {/* Features Grid */}
        <View style={styles.featuresGrid}>
          {/* QR Kod */}
          <View style={styles.featureBox}>
            <View
              style={[
                styles.featureIcon,
                { backgroundColor: theme.colors.primary[100] },
              ]}
            >
              <Text style={styles.featureEmoji}>📱</Text>
            </View>
            <Text style={styles.featureBoxTitle}>QR Kod Sistemi</Text>
            <Text style={styles.featureBoxDesc}>
              Hızlı ve güvenli kimlik doğrulama
            </Text>
          </View>

          {/* Not Paylaşımı */}
          <View style={styles.featureBox}>
            <View
              style={[
                styles.featureIcon,
                { backgroundColor: theme.colors.secondary[100] },
              ]}
            >
              <Text style={styles.featureEmoji}>📝</Text>
            </View>
            <Text style={styles.featureBoxTitle}>Not Paylaşımı</Text>
            <Text style={styles.featureBoxDesc}>Günlük raporlar ve notlar</Text>
          </View>

          {/* Mesajlaşma */}
          <View style={styles.featureBox}>
            <View
              style={[
                styles.featureIcon,
                { backgroundColor: theme.colors.success[100] },
              ]}
            >
              <Text style={styles.featureEmoji}>💬</Text>
            </View>
            <Text style={styles.featureBoxTitle}>Mesajlaşma</Text>
            <Text style={styles.featureBoxDesc}>Öğretmen-veli iletişimi</Text>
          </View>

          {/* Bildirimler */}
          <View style={styles.featureBox}>
            <View
              style={[
                styles.featureIcon,
                { backgroundColor: theme.colors.warning[100] },
              ]}
            >
              <Text style={styles.featureEmoji}>🔔</Text>
            </View>
            <Text style={styles.featureBoxTitle}>Bildirimler</Text>
            <Text style={styles.featureBoxDesc}>Anlık push bildirimleri</Text>
          </View>

          {/* Fotoğraf Paylaşımı */}
          <View style={styles.featureBox}>
            <View
              style={[
                styles.featureIcon,
                { backgroundColor: theme.colors.accent[100] },
              ]}
            >
              <Text style={styles.featureEmoji}>📸</Text>
            </View>
            <Text style={styles.featureBoxTitle}>Fotoğraflar</Text>
            <Text style={styles.featureBoxDesc}>
              Günlük aktivite fotoğrafları
            </Text>
          </View>

          {/* İstatistikler */}
          <View style={styles.featureBox}>
            <View
              style={[
                styles.featureIcon,
                { backgroundColor: theme.colors.error[100] },
              ]}
            >
              <Text style={styles.featureEmoji}>📊</Text>
            </View>
            <Text style={styles.featureBoxTitle}>İstatistikler</Text>
            <Text style={styles.featureBoxDesc}>
              Gelişim grafikleri ve raporlar
            </Text>
          </View>
        </View>

        {/* Highlight Box */}
        <View style={styles.highlightBox}>
          <Text style={styles.highlightTitle}>🎯 Güvenlik Önceliğimiz</Text>
          <Text style={styles.highlightText}>
            Tüm verileriniz şifrelenmiş olarak saklanır. Sadece yetkili kişiler
            bilgilere erişebilir.
          </Text>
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
    marginBottom: theme.spacing[6],
  },
  title: {
    ...theme.typography.styles.h2,
    color: theme.colors.text.primary,
    marginTop: theme.spacing[3],
    marginBottom: theme.spacing[2],
  },
  subtitle: {
    ...theme.typography.styles.bodyLarge,
    color: theme.colors.text.secondary,
  },
  featuresGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: theme.spacing[6],
  },
  featureBox: {
    width: "47%",
    padding: theme.spacing[4],
    backgroundColor: theme.colors.background.muted,
    borderRadius: theme.borderRadius.lg,
    ...theme.shadows.sm,
    marginBottom: theme.spacing[3],
  },
  featureIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: theme.spacing[2],
  },
  featureEmoji: {
    fontSize: 24,
  },
  featureBoxTitle: {
    ...theme.typography.styles.h6,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[1],
  },
  featureBoxDesc: {
    ...theme.typography.styles.caption,
    color: theme.colors.text.secondary,
    lineHeight: 16,
  },
  highlightBox: {
    padding: theme.spacing[4],
    backgroundColor: theme.colors.primary[50],
    borderRadius: theme.borderRadius.lg,
    borderLeftWidth: 4,
    borderLeftColor: theme.colors.primary[500],
  },
  highlightTitle: {
    ...theme.typography.styles.h6,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[2],
  },
  highlightText: {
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

export default FeaturesScreen;
