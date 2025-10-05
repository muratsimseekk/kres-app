import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";

interface LoginScreenProps {
  onLogin: (userType: "veli" | "egitimci", userId: string) => void;
  onNavigateToRegister: () => void;
}

export default function LoginScreen({
  onLogin,
  onNavigateToRegister,
}: LoginScreenProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userType, setUserType] = useState<"parent" | "teacher">("parent");

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Hata", "Lütfen tüm alanları doldurun");
      return;
    }

    // Basit validasyon
    if (!email.includes("@")) {
      Alert.alert("Hata", "Geçerli bir email adresi girin");
      return;
    }

    if (password.length < 6) {
      Alert.alert("Hata", "Şifre en az 6 karakter olmalıdır");
      return;
    }

    try {
      // Email ile kullanıcı ara
      const endpoint = userType === "teacher" ? "egitimci" : "veli";
      const response = await fetch(`http://localhost:3000/${endpoint}`);
      const users = await response.json();

      // Email eşleşmesi kontrol et
      const user = users.find((u: any) => u.email === email);

      if (!user) {
        Alert.alert("Hata", "Kullanıcı bulunamadı");
        return;
      }

      // Başarılı giriş
      Alert.alert("Başarılı", "Giriş yapıldı!", [
        {
          text: "Tamam",
          onPress: () =>
            onLogin(userType === "teacher" ? "egitimci" : "veli", user.id),
        },
      ]);
    } catch (error) {
      console.error("Giriş hatası:", error);
      Alert.alert("Hata", "Sunucuya bağlanılamadı");
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.logo}>🎓</Text>
          <Text style={styles.title}>Kres App</Text>
          <Text style={styles.subtitle}>Eğitim Yönetim Sistemi</Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.formTitle}>Giriş Yap</Text>

          {/* Kullanıcı Tipi Seçimi */}
          <View style={styles.userTypeContainer}>
            <TouchableOpacity
              style={[
                styles.userTypeButton,
                userType === "parent" && styles.userTypeButtonActive,
              ]}
              onPress={() => setUserType("parent")}
            >
              <Text
                style={[
                  styles.userTypeText,
                  userType === "parent" && styles.userTypeTextActive,
                ]}
              >
                👨‍👩‍👧‍👦 Veli
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.userTypeButton,
                userType === "teacher" && styles.userTypeButtonActive,
              ]}
              onPress={() => setUserType("teacher")}
            >
              <Text
                style={[
                  styles.userTypeText,
                  userType === "teacher" && styles.userTypeTextActive,
                ]}
              >
                👩‍🏫 Eğitimci
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              style={styles.input}
              placeholder="ornek@email.com"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Şifre</Text>
            <TextInput
              style={styles.input}
              placeholder="Şifrenizi girin"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />
          </View>

          <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
            <Text style={styles.loginButtonText}>Giriş Yap</Text>
          </TouchableOpacity>

          {userType === "parent" && (
            <TouchableOpacity
              style={styles.registerButton}
              onPress={onNavigateToRegister}
            >
              <Text style={styles.registerButtonText}>
                Üye değilseniz üye olun
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5DC",
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 20,
  },
  header: {
    alignItems: "center",
    marginBottom: 40,
  },
  logo: {
    fontSize: 60,
    marginBottom: 10,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#6200ea",
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
  },
  form: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 30,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  formTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
    textAlign: "center",
    marginBottom: 30,
  },
  userTypeContainer: {
    flexDirection: "row",
    marginBottom: 20,
    backgroundColor: "#f5f5f5",
    borderRadius: 10,
    padding: 4,
  },
  userTypeButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: "center",
    borderRadius: 8,
  },
  userTypeButtonActive: {
    backgroundColor: "#6200ea",
  },
  userTypeText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#666",
  },
  userTypeTextActive: {
    color: "#fff",
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    padding: 15,
    fontSize: 16,
    backgroundColor: "#f9f9f9",
  },
  loginButton: {
    backgroundColor: "#6200ea",
    borderRadius: 10,
    padding: 15,
    alignItems: "center",
    marginTop: 10,
  },
  loginButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  registerButton: {
    marginTop: 20,
    alignItems: "center",
  },
  registerButtonText: {
    color: "#6200ea",
    fontSize: 16,
    textDecorationLine: "underline",
  },
});
