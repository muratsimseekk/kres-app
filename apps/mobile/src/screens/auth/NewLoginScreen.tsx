import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import { theme } from "../../theme";
import { Button, Input } from "../../components/ui";

interface NewLoginScreenProps {
  onLogin: (
    email: string,
    password: string,
    role: "parent" | "teacher"
  ) => void;
  onForgotPassword: () => void;
  role: "parent" | "teacher";
}

export const NewLoginScreen: React.FC<NewLoginScreenProps> = ({
  onLogin,
  onForgotPassword,
  role,
}) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>(
    {}
  );

  const roleConfig = {
    parent: {
      title: "Veli Girişi",
      subtitle: "Çocuğunuzun gelişimini takip edin",
      color: theme.colors.roles.parent.main,
      gradient: [theme.colors.primary[500], theme.colors.primary[700]],
      emoji: "👨‍👩‍👧",
    },
    teacher: {
      title: "Eğitimci Girişi",
      subtitle: "Öğrencilerinizi yönetin",
      color: theme.colors.roles.teacher.main,
      gradient: [theme.colors.secondary[500], theme.colors.secondary[700]],
      emoji: "👨‍🏫",
    },
  };

  const config = roleConfig[role];

  const validateForm = () => {
    const newErrors: { email?: string; password?: string } = {};

    if (!email) {
      newErrors.email = "Email adresi gerekli";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Geçerli bir email adresi girin";
    }

    if (!password) {
      newErrors.password = "Şifre gerekli";
    } else if (password.length < 6) {
      newErrors.password = "Şifre en az 6 karakter olmalı";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async () => {
    if (!validateForm()) return;

    setLoading(true);
    try {
      await onLogin(email, password, role);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.keyboardView}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Header with Gradient */}
          <LinearGradient
            colors={config.gradient}
            style={styles.header}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <View style={styles.headerContent}>
              <Text style={styles.emoji}>{config.emoji}</Text>
              <Text style={styles.headerTitle}>{config.title}</Text>
              <Text style={styles.headerSubtitle}>{config.subtitle}</Text>
            </View>
          </LinearGradient>

          {/* Form Card */}
          <View style={styles.formCard}>
            <Text style={styles.formTitle}>Hoş Geldiniz</Text>
            <Text style={styles.formSubtitle}>Hesabınıza giriş yapın</Text>

            {/* Email Input */}
            <Input
              label="Email"
              placeholder="ornek@email.com"
              value={email}
              onChangeText={(text) => {
                setEmail(text);
                if (errors.email) setErrors({ ...errors, email: undefined });
              }}
              error={errors.email}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              leftIcon={<Text style={styles.inputIcon}>📧</Text>}
            />

            {/* Password Input */}
            <Input
              label="Şifre"
              placeholder="••••••••"
              value={password}
              onChangeText={(text) => {
                setPassword(text);
                if (errors.password)
                  setErrors({ ...errors, password: undefined });
              }}
              error={errors.password}
              secureTextEntry
              leftIcon={<Text style={styles.inputIcon}>🔒</Text>}
            />

            {/* Remember Me & Forgot Password */}
            <View style={styles.optionsRow}>
              <TouchableOpacity
                style={styles.rememberMe}
                onPress={() => setRememberMe(!rememberMe)}
                activeOpacity={0.7}
              >
                <View
                  style={[
                    styles.checkbox,
                    rememberMe && styles.checkboxChecked,
                  ]}
                >
                  {rememberMe && <Text style={styles.checkmark}>✓</Text>}
                </View>
                <Text style={styles.rememberMeText}>Beni Hatırla</Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={onForgotPassword} activeOpacity={0.7}>
                <Text style={[styles.link, { color: config.color }]}>
                  Şifremi Unuttum
                </Text>
              </TouchableOpacity>
            </View>

            {/* Login Button */}
            <Button
              variant="primary"
              size="lg"
              fullWidth
              onPress={handleLogin}
              loading={loading}
              style={[styles.loginButton, { backgroundColor: config.color }]}
            >
              Giriş Yap
            </Button>

          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background.light,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  header: {
    paddingVertical: theme.spacing[12],
    paddingHorizontal: theme.spacing[6],
    borderBottomLeftRadius: theme.borderRadius["2xl"],
    borderBottomRightRadius: theme.borderRadius["2xl"],
  },
  headerContent: {
    alignItems: "center",
  },
  emoji: {
    fontSize: 64,
    marginBottom: theme.spacing[3],
  },
  headerTitle: {
    ...theme.typography.styles.h2,
    color: theme.colors.text.inverse,
    marginBottom: theme.spacing[2],
  },
  headerSubtitle: {
    ...theme.typography.styles.body,
    color: "rgba(255, 255, 255, 0.9)",
  },
  formCard: {
    flex: 1,
    paddingHorizontal: theme.spacing[6],
    paddingTop: theme.spacing[8],
  },
  formTitle: {
    ...theme.typography.styles.h3,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[2],
  },
  formSubtitle: {
    ...theme.typography.styles.body,
    color: theme.colors.text.secondary,
    marginBottom: theme.spacing[6],
  },
  inputIcon: {
    fontSize: 20,
  },
  optionsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: theme.spacing[6],
  },
  rememberMe: {
    flexDirection: "row",
    alignItems: "center",
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: theme.colors.border.medium,
    marginRight: theme.spacing[2],
    alignItems: "center",
    justifyContent: "center",
  },
  checkboxChecked: {
    backgroundColor: theme.colors.primary[500],
    borderColor: theme.colors.primary[500],
  },
  checkmark: {
    color: theme.colors.text.inverse,
    fontSize: 12,
    fontWeight: theme.typography.weights.bold,
  },
  rememberMeText: {
    ...theme.typography.styles.bodySmall,
    color: theme.colors.text.secondary,
  },
  link: {
    ...theme.typography.styles.bodySmall,
    fontWeight: theme.typography.weights.semibold,
  },
  loginButton: {
    marginBottom: theme.spacing[6],
  },
});

export default NewLoginScreen;
