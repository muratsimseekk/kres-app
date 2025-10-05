import React, { useState, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Alert,
  Image,
} from "react-native";
import DashboardScreen from "./src/screens/DashboardScreen";
import LoginScreen from "./src/screens/LoginScreen";
import RegisterScreen from "./src/screens/RegisterScreen";
import EgitimciDashboardScreen from "./src/screens/EgitimciDashboardScreen";
import VeliDashboardScreen from "./src/screens/VeliDashboardScreen";

const { width } = Dimensions.get("window");

export default function App() {
  const [currentPage, setCurrentPage] = useState(0);
  const [showDashboard, setShowDashboard] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [userType, setUserType] = useState<"veli" | "egitimci" | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const scrollViewRef = useRef<ScrollView>(null);

  const pages = [
    {
      id: "1",
      title: "🎓 Hoş Geldiniz",
      subtitle: "Kres App Eğitim Yönetim Sistemi",
      description: "Öğrenci, veli ve öğretmenler için kapsamlı bir platform.",
      icon: "📚",
      colors: ["#6200ea", "#8800ff"],
    },
    {
      id: "2",
      title: "💬 Gerçek Zamanlı İletişim",
      subtitle: "Anlık Mesajlaşma ve Duyurular",
      description: "Veli ve öğretmenler arasında kolay ve hızlı iletişim.",
      icon: "🗣️",
      colors: ["#007bff", "#00aaff"],
      image: require("./assets/gercek_zamanli_iletisim.png"),
    },
    {
      id: "3",
      title: "📊 Akademik Takip ve Raporlama",
      subtitle: "Öğrenci Gelişimini Yakından Takip Edin",
      description:
        "Detaylı raporlar ve performans analizleri ile her şey kontrol altında.",
      icon: "📈",
      colors: ["#28a745", "#33cc33"],
      image: require("./assets/akademik_raporlama.png"),
    },
  ];

  const handleScroll = (event: any) => {
    const contentOffsetX = event.nativeEvent.contentOffset.x;
    const page = Math.round(contentOffsetX / width);
    setCurrentPage(page);
  };

  const scrollToPage = (pageIndex: number) => {
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollTo({ x: pageIndex * width, animated: true });
    }
  };

  const handleNext = () => {
    if (currentPage < pages.length - 1) {
      scrollToPage(currentPage + 1);
    } else {
      // Onboarding bitti, giriş ekranına geç
      setShowLogin(true);
    }
  };

  const handlePrevious = () => {
    if (currentPage > 0) {
      scrollToPage(currentPage - 1);
    }
  };

  const handleLeftTap = () => {
    handlePrevious();
  };

  const handleRightTap = () => {
    handleNext();
  };

  const handleLogin = (type: "veli" | "egitimci", id: string) => {
    setUserType(type);
    setUserId(id);
    setShowLogin(false);
    setShowDashboard(true);
  };

  const handleLogout = () => {
    setUserType(null);
    setUserId(null);
    setShowDashboard(false);
    setShowLogin(true);
  };

  const handleNavigateToRegister = () => {
    setShowLogin(false);
    setShowRegister(true);
  };

  const handleRegister = () => {
    setShowRegister(false);
    setShowDashboard(true);
  };

  const handleNavigateToLogin = () => {
    setShowRegister(false);
    setShowLogin(true);
  };

  // Dashboard gösteriliyorsa kullanıcı tipine göre dashboard'ı render et
  if (showDashboard) {
    if (userType === "egitimci" && userId) {
      return (
        <EgitimciDashboardScreen egitimciId={userId} onLogout={handleLogout} />
      );
    } else if (userType === "veli" && userId) {
      return <VeliDashboardScreen veliId={userId} onLogout={handleLogout} />;
    } else {
      return <DashboardScreen />;
    }
  }

  // Giriş ekranı gösteriliyorsa giriş ekranını render et
  if (showLogin) {
    return (
      <LoginScreen
        onLogin={handleLogin}
        onNavigateToRegister={handleNavigateToRegister}
      />
    );
  }

  // Kayıt ekranı gösteriliyorsa kayıt ekranını render et
  if (showRegister) {
    return (
      <RegisterScreen
        onRegister={handleRegister}
        onNavigateToLogin={handleNavigateToLogin}
      />
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView
        ref={scrollViewRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        style={styles.scrollView}
      >
        {pages.map((page, index) => (
          <View
            key={page.id}
            style={[styles.page, { backgroundColor: page.colors[0] }]}
          >
            {page.image ? (
              <Image
                source={page.image}
                style={styles.fullScreenImage}
                resizeMode="contain"
              />
            ) : (
              <Text style={styles.icon}>{page.icon}</Text>
            )}
          </View>
        ))}
      </ScrollView>

      <View style={styles.pagination}>
        {pages.map((_, index) => (
          <View
            key={index}
            style={[
              styles.dot,
              { backgroundColor: index === currentPage ? "#6200ea" : "#ccc" },
            ]}
          />
        ))}
      </View>

      {/* Sol tarafta tıklama alanı - önceki sayfa */}
      <TouchableOpacity style={styles.leftTapArea} onPress={handleLeftTap} />

      {/* Sağ tarafta tıklama alanı - sonraki sayfa */}
      <TouchableOpacity style={styles.rightTapArea} onPress={handleRightTap} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5DC", // Bej renk
  },
  scrollView: {
    flex: 1,
  },
  page: {
    width: width,
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },
  fullScreenImage: {
    width: width,
    height: "100%",
    position: "absolute",
    top: 0,
    left: 0,
    resizeMode: "contain",
  },
  icon: {
    fontSize: 80,
    marginBottom: 20,
  },
  title: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 10,
    textAlign: "center",
    fontFamily: "System", // Alan Sans için placeholder
  },
  subtitle: {
    fontSize: 20,
    color: "#eee",
    marginBottom: 20,
    textAlign: "center",
    fontFamily: "System", // Alan Sans için placeholder
  },
  description: {
    fontSize: 16,
    color: "#ddd",
    textAlign: "center",
    marginHorizontal: 20,
    fontFamily: "System", // Alan Sans için placeholder
  },
  pagination: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 10,
    position: "absolute",
    bottom: 40,
    width: "100%",
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginHorizontal: 5,
  },
  leftTapArea: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    width: width / 2, // Ekranın sol yarısı
    // backgroundColor: 'rgba(255,0,0,0.1)', // Debug için
  },
  rightTapArea: {
    position: "absolute",
    right: 0,
    top: 0,
    bottom: 0,
    width: width / 2, // Ekranın sağ yarısı
    // backgroundColor: 'rgba(0,255,0,0.1)', // Debug için
  },
});
