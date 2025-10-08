import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { theme } from "../../theme";
import { Button } from "../../components/ui";

interface RoleSelectionScreenProps {
  onSelectRole: (role: "parent" | "teacher") => void;
  onBack: () => void;
}

export const RoleSelectionScreen: React.FC<RoleSelectionScreenProps> = ({
  onSelectRole,
  onBack,
}) => {
  const [selectedRole, setSelectedRole] = useState<"parent" | "teacher" | null>(
    null
  );

  const handleContinue = () => {
    if (selectedRole) {
      onSelectRole(selectedRole);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Rol Seçimi</Text>
          <Text style={styles.subtitle}>
            Platformu nasıl kullanacağınızı seçin
          </Text>
        </View>

        {/* Role Cards */}
        <View style={styles.rolesContainer}>
          {/* Parent Role */}
          <TouchableOpacity
            style={[
              styles.roleCard,
              selectedRole === "parent" && styles.roleCardSelected,
              { borderColor: theme.colors.roles.parent.main },
            ]}
            onPress={() => setSelectedRole("parent")}
            activeOpacity={0.7}
          >
            <View
              style={[
                styles.roleIcon,
                {
                  backgroundColor:
                    selectedRole === "parent"
                      ? theme.colors.roles.parent.main
                      : theme.colors.roles.parent.bg,
                },
              ]}
            >
              <Text style={styles.roleEmoji}>👨‍👩‍👧</Text>
            </View>
            <Text style={styles.roleTitle}>Veli</Text>
            <Text style={styles.roleDescription}>
              Çocuğunuzun gelişimini takip edin, öğretmenlerle iletişim kurun,
              raporları görüntüleyin.
            </Text>
            {selectedRole === "parent" && (
              <View style={styles.checkmark}>
                <Text style={styles.checkmarkText}>✓</Text>
              </View>
            )}
          </TouchableOpacity>

          {/* Teacher Role */}
          <TouchableOpacity
            style={[
              styles.roleCard,
              selectedRole === "teacher" && styles.roleCardSelected,
              { borderColor: theme.colors.roles.teacher.main },
            ]}
            onPress={() => setSelectedRole("teacher")}
            activeOpacity={0.7}
          >
            <View
              style={[
                styles.roleIcon,
                {
                  backgroundColor:
                    selectedRole === "teacher"
                      ? theme.colors.roles.teacher.main
                      : theme.colors.roles.teacher.bg,
                },
              ]}
            >
              <Text style={styles.roleEmoji}>👨‍🏫</Text>
            </View>
            <Text style={styles.roleTitle}>Eğitimci</Text>
            <Text style={styles.roleDescription}>
              Öğrencilerinizi yönetin, raporlar oluşturun, velilerle iletişim
              kurun.
            </Text>
            {selectedRole === "teacher" && (
              <View style={styles.checkmark}>
                <Text style={styles.checkmarkText}>✓</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>

        {/* Info Box */}
        <View style={styles.infoBox}>
          <Text style={styles.infoText}>
            💡 Rolünüzü daha sonra değiştiremezsiniz. Lütfen doğru seçimi
            yaptığınızdan emin olun.
          </Text>
        </View>
      </View>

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
          onPress={handleContinue}
          disabled={!selectedRole}
          style={styles.nextButton}
        >
          Devam Et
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
  content: {
    flex: 1,
    paddingHorizontal: theme.spacing[6],
    paddingTop: theme.spacing[8],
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
  rolesContainer: {
    marginBottom: theme.spacing[6],
  },
  roleCard: {
    padding: theme.spacing[5],
    backgroundColor: theme.colors.background.muted,
    borderRadius: theme.borderRadius.lg,
    borderWidth: 2,
    borderColor: "transparent",
    ...theme.shadows.sm,
    position: "relative",
    marginBottom: theme.spacing[4],
  },
  roleCardSelected: {
    borderWidth: 3,
    ...theme.shadows.md,
  },
  roleIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: theme.spacing[3],
  },
  roleEmoji: {
    fontSize: 32,
  },
  roleTitle: {
    ...theme.typography.styles.h4,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[2],
  },
  roleDescription: {
    ...theme.typography.styles.body,
    color: theme.colors.text.secondary,
    lineHeight: 24,
  },
  checkmark: {
    position: "absolute",
    top: theme.spacing[4],
    right: theme.spacing[4],
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: theme.colors.success[500],
    alignItems: "center",
    justifyContent: "center",
  },
  checkmarkText: {
    color: theme.colors.text.inverse,
    fontSize: 18,
    fontWeight: theme.typography.weights.bold,
  },
  infoBox: {
    padding: theme.spacing[4],
    backgroundColor: theme.colors.warning[50],
    borderRadius: theme.borderRadius.md,
    borderLeftWidth: 4,
    borderLeftColor: theme.colors.warning[500],
  },
  infoText: {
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

export default RoleSelectionScreen;
