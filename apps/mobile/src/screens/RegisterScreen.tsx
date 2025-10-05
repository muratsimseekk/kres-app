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

interface RegisterScreenProps {
  onRegister: () => void;
  onNavigateToLogin: () => void;
}

export default function RegisterScreen({
  onRegister,
  onNavigateToLogin,
}: RegisterScreenProps) {
  const [formData, setFormData] = useState({
    email: "",
    firstName: "",
    lastName: "",
    studentTc: "",
    password: "",
    confirmPassword: "",
  });
  const [veliRol, setVeliRol] = useState<"MOTHER" | "FATHER">("MOTHER");
  const [userType] = useState<"parent">("parent");

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleRegister = async () => {
    const { email, firstName, lastName, studentTc, password, confirmPassword } =
      formData;

    // Validasyonlar
    if (!email || !firstName || !lastName || !password || !confirmPassword) {
      Alert.alert("Hata", "Lütfen tüm alanları doldurun");
      return;
    }

    if (!studentTc) {
      Alert.alert("Hata", "Öğrenci TC kimlik numarası gereklidir");
      return;
    }

    if (!email.includes("@")) {
      Alert.alert("Hata", "Geçerli bir email adresi girin");
      return;
    }

    if (password.length < 6) {
      Alert.alert("Hata", "Şifre en az 6 karakter olmalıdır");
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert("Hata", "Şifreler eşleşmiyor");
      return;
    }

    if (studentTc.length !== 11) {
      Alert.alert("Hata", "TC kimlik numarası 11 haneli olmalıdır");
      return;
    }

    try {
      // 1. Önce öğrenciyi kaydet
      const ogrenciResponse = await fetch("http://localhost:3000/ogrenci", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          tckn: studentTc,
          ad: "Öğrenci", // Varsayılan değer
          soyad: "Öğrenci", // Varsayılan değer
          sinifId: "sinif-1", // Varsayılan sınıf
        }),
      });

      if (!ogrenciResponse.ok) {
        const ogrenciResult = await ogrenciResponse.json();
        // Öğrenci zaten varsa devam et
        if (!ogrenciResult.message?.includes("zaten mevcut")) {
          throw new Error(ogrenciResult.message || "Öğrenci kaydı başarısız");
        }
      }

      // 2. Öğrencinin mevcut veli sayısını ve rol durumunu kontrol et
      const veliSayisiResponse = await fetch(
        `http://localhost:3000/veli-ogrenci/ogrenci/${studentTc}`
      );
      if (veliSayisiResponse.ok) {
        const veliSayisiResult = await veliSayisiResponse.json();
        const mevcutVeliler = veliSayisiResult.veliler || [];
        const mevcutVeliSayisi = mevcutVeliler.length;

        if (mevcutVeliSayisi >= 2) {
          Alert.alert(
            "Hata",
            "Bu öğrencinin zaten 2 velisi var. Maksimum 2 veli eklenebilir."
          );
          return;
        }

        // Seçilen rol zaten kullanılmış mı kontrol et
        const mevcutRoller = mevcutVeliler.map((v: any) => v.rol);
        if (mevcutRoller.includes(veliRol)) {
          const rolAdi = veliRol === "MOTHER" ? "Anne" : "Baba";
          Alert.alert(
            "Hata",
            `Bu öğrenci için ${rolAdi} rolü zaten kayıtlı. Lütfen diğer rolü seçin.`
          );
          return;
        }
      }

      // 3. Veli kaydını oluştur (benzersiz TC oluştur)
      const veliTc = Date.now().toString().slice(-11); // Benzersiz TC oluştur

      const veliResponse = await fetch("http://localhost:3000/veli", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          tckn: veliTc, // Benzersiz veli TC'si
          ad: firstName,
          soyad: lastName,
          email: email,
          phone: "",
        }),
      });

      const veliResult = await veliResponse.json();

      if (!veliResponse.ok) {
        throw new Error(veliResult.message || "Veli kaydı başarısız");
      }

      // 4. Veli-öğrenci bağlantısını oluştur
      const baglantiResponse = await fetch(
        "http://localhost:3000/veli-ogrenci/bagla",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            veliTc: veliTc, // Benzersiz veli TC'si
            ogrenciTc: studentTc, // Öğrenci TC'si
            rol: veliRol, // Seçilen rol (MOTHER veya FATHER)
          }),
        }
      );

      if (!baglantiResponse.ok) {
        const baglantiResult = await baglantiResponse.json();
        throw new Error(baglantiResult.message || "Bağlantı işlemi başarısız");
      }

      Alert.alert("Başarılı", "Veli kaydı ve öğrenci bağlantısı oluşturuldu!", [
        {
          text: "Tamam",
          onPress: onRegister,
        },
      ]);
    } catch (error) {
      console.error("Kayıt hatası:", error);
      Alert.alert(
        "Hata",
        error.message || "Sunucuya bağlanılamadı. Lütfen tekrar deneyin."
      );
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
          <Text style={styles.title}>Veli Kayıt</Text>
          <Text style={styles.subtitle}>Kres App'e katılın</Text>
        </View>

        <View style={styles.form}>
          {/* Veli Kayıt Formu */}
          <View style={styles.formHeader}>
            <Text style={styles.formHeaderText}>👨‍👩‍👧‍👦 Veli Kayıt Formu</Text>
            <Text style={styles.formHeaderSubtext}>
              Öğrencinizin bilgileri ile kayıt olun
            </Text>
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              style={styles.input}
              placeholder="ornek@email.com"
              value={formData.email}
              onChangeText={(value) => handleInputChange("email", value)}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          <View style={styles.inputRow}>
            <View style={[styles.inputContainer, { flex: 1, marginRight: 10 }]}>
              <Text style={styles.label}>Veli Adı</Text>
              <TextInput
                style={styles.input}
                placeholder="Veli adınız"
                value={formData.firstName}
                onChangeText={(value) => handleInputChange("firstName", value)}
              />
            </View>

            <View style={[styles.inputContainer, { flex: 1, marginLeft: 10 }]}>
              <Text style={styles.label}>Veli Soyadı</Text>
              <TextInput
                style={styles.input}
                placeholder="Veli soyadınız"
                value={formData.lastName}
                onChangeText={(value) => handleInputChange("lastName", value)}
              />
            </View>
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Veli Rolü</Text>
            <View style={styles.roleContainer}>
              <TouchableOpacity
                style={[
                  styles.roleButton,
                  veliRol === "MOTHER" && styles.roleButtonActive,
                ]}
                onPress={() => setVeliRol("MOTHER")}
              >
                <Text
                  style={[
                    styles.roleButtonText,
                    veliRol === "MOTHER" && styles.roleButtonTextActive,
                  ]}
                >
                  👩 Anne
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.roleButton,
                  veliRol === "FATHER" && styles.roleButtonActive,
                ]}
                onPress={() => setVeliRol("FATHER")}
              >
                <Text
                  style={[
                    styles.roleButtonText,
                    veliRol === "FATHER" && styles.roleButtonTextActive,
                  ]}
                >
                  👨 Baba
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Öğrenci TC Kimlik No</Text>
            <TextInput
              style={styles.input}
              placeholder="12345678901"
              value={formData.studentTc}
              onChangeText={(value) => handleInputChange("studentTc", value)}
              keyboardType="numeric"
              maxLength={11}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Şifre</Text>
            <TextInput
              style={styles.input}
              placeholder="En az 6 karakter"
              value={formData.password}
              onChangeText={(value) => handleInputChange("password", value)}
              secureTextEntry
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Şifre Tekrar</Text>
            <TextInput
              style={styles.input}
              placeholder="Şifrenizi tekrar girin"
              value={formData.confirmPassword}
              onChangeText={(value) =>
                handleInputChange("confirmPassword", value)
              }
              secureTextEntry
            />
          </View>

          <TouchableOpacity
            style={styles.registerButton}
            onPress={handleRegister}
          >
            <Text style={styles.registerButtonText}>Üye Ol</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.loginButton}
            onPress={onNavigateToLogin}
          >
            <Text style={styles.loginButtonText}>
              Zaten üye misiniz? Giriş yapın
            </Text>
          </TouchableOpacity>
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
  formHeader: {
    backgroundColor: "#f0f0ff",
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#e0e0ff",
  },
  formHeaderText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#6200ea",
    marginBottom: 5,
  },
  formHeaderSubtext: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
  },
  inputRow: {
    flexDirection: "row",
    marginBottom: 20,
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
  registerButton: {
    backgroundColor: "#6200ea",
    borderRadius: 10,
    padding: 15,
    alignItems: "center",
    marginTop: 10,
  },
  registerButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  loginButton: {
    marginTop: 20,
    alignItems: "center",
  },
  loginButtonText: {
    color: "#6200ea",
    fontSize: 16,
    textDecorationLine: "underline",
  },
  roleContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 15,
  },
  roleButton: {
    flex: 1,
    borderWidth: 2,
    borderColor: "#ddd",
    borderRadius: 10,
    padding: 15,
    alignItems: "center",
    backgroundColor: "#f9f9f9",
  },
  roleButtonActive: {
    borderColor: "#6200ea",
    backgroundColor: "#f0e6ff",
  },
  roleButtonText: {
    fontSize: 16,
    color: "#666",
    fontWeight: "600",
  },
  roleButtonTextActive: {
    color: "#6200ea",
    fontWeight: "bold",
  },
});
