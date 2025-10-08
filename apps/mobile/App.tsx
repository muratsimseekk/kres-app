import React, { useState } from "react";
import { View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { OnboardingContainer } from "./src/screens/onboarding";
import { NewLoginScreen } from "./src/screens/auth";
import { ParentDashboard, TeacherDashboard } from "./src/screens/dashboard";

type AppScreen = "onboarding" | "login" | "dashboard";
type UserRole = "parent" | "teacher" | null;

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<AppScreen>("onboarding");
  const [userRole, setUserRole] = useState<UserRole>(null);
  const [user, setUser] = useState<any>(null);

  // Onboarding tamamlandığında
  const handleOnboardingComplete = (role: "parent" | "teacher") => {
    setUserRole(role);
    setCurrentScreen("login");
  };

  // Login başarılı olduğunda
  const handleLogin = async (
    email: string,
    password: string,
    role: "parent" | "teacher"
  ) => {
    try {
      console.log("Login:", { email, password, role });

      if (role === "parent") {
        // Veli girişi - API'den veli bilgilerini çek
        const response = await fetch(
          `http://localhost:3000/veli/email/${email}`
        );
        if (!response.ok) {
          throw new Error("Veli bulunamadı");
        }
        const veliData = await response.json();

        // Veli-öğrenci ilişkisini kontrol et
        if (!veliData.VeliBag || !veliData.VeliBag.Ogrenci) {
          throw new Error("Bu veliye bağlı öğrenci bulunamadı");
        }

        const ogrenci = veliData.VeliBag.Ogrenci;

        setUser({
          name: `${ogrenci.ad} ${ogrenci.soyad}`, // Öğrencinin adı
          email: veliData.email,
          role: "parent",
          avatar: undefined,
          veliId: veliData.id,
          ogrenciId: ogrenci.id,
          ogrenciAdi: `${ogrenci.ad} ${ogrenci.soyad}`,
          sinifAdi: ogrenci.Sinif?.ad || "Bilinmiyor",
        });
      } else {
        // Eğitimci girişi - API'den eğitimci bilgilerini çek
        const response = await fetch(
          `http://localhost:3000/egitimci/email/${email}`
        );
        if (!response.ok) {
          throw new Error("Eğitimci bulunamadı");
        }
        const egitimciData = await response.json();

        setUser({
          name: `${egitimciData.ad} ${egitimciData.soyad}`,
          email: egitimciData.email,
          role: "teacher",
          avatar: undefined,
          title: egitimciData.SinifAtama?.[0]?.Sinif?.ad
            ? `${egitimciData.SinifAtama[0].Sinif.ad} Sınıfı Öğretmeni`
            : "Öğretmen",
          egitimciId: egitimciData.id,
        });
      }

      setUserRole(role);
      setCurrentScreen("dashboard");
    } catch (error) {
      console.error("Login error:", error);
      const errorMessage =
        error instanceof Error ? error.message : "Bilinmeyen hata";
      alert(`Giriş hatası: ${errorMessage}`);
    }
  };

  // Logout
  const handleLogout = () => {
    setUser(null);
    setUserRole(null);
    setCurrentScreen("onboarding");
  };

  // Navigation handlers
  const handleNavigateToLogin = () => {
    setCurrentScreen("login");
  };

  const handleForgotPassword = () => {
    console.log("Forgot password");
    // TODO: Implement forgot password flow
  };

  // Veli dashboard verilerini API'den çek
  const fetchParentData = async (veliId: string) => {
    try {
      const response = await fetch(
        `http://localhost:3000/veli/dashboard/summary/${veliId}`
      );
      if (!response.ok) {
        throw new Error("Veli dashboard verileri alınamadı");
      }
      return await response.json();
    } catch (error) {
      console.error("Parent data fetch error:", error);
      // Fallback mock data
      return {
        veli: { ad: "Veli", soyad: "Adı" },
        ogrenci: {
          ad: "Öğrenci",
          soyad: "Adı",
          sinif: { ad: "Papatya Sınıfı" },
        },
        ogretmenler: [{ ad: "Öğretmen", soyad: "Adı" }],
        sonRaporlar: [],
      };
    }
  };

  const mockTeacherData = {
    classes: [
      { id: "1", name: "Papatya", studentCount: 15, capacity: 20 },
      { id: "2", name: "Lale", studentCount: 18, capacity: 20 },
    ],
    students: [
      {
        id: "1",
        name: "Ayşe Yılmaz",
        class: "Papatya",
        attendance: 95,
        behavior: "excellent" as const,
        parentName: "Ahmet Yılmaz",
        lastNote: "Bugün çok aktifti",
      },
      {
        id: "2",
        name: "Mehmet Demir",
        class: "Papatya",
        attendance: 88,
        behavior: "good" as const,
        parentName: "Fatma Demir",
      },
      {
        id: "3",
        name: "Zeynep Kaya",
        class: "Papatya",
        attendance: 92,
        behavior: "excellent" as const,
        parentName: "Ali Kaya",
      },
    ],
    stats: {
      totalStudents: 15,
      presentToday: 14,
      pendingNotes: 3,
      unreadMessages: 5,
    },
  };

  // Render screens based on current state
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        {currentScreen === "onboarding" && (
          <OnboardingContainer onComplete={handleOnboardingComplete} />
        )}

        {currentScreen === "login" && (
          <NewLoginScreen
            role={userRole || "parent"}
            onLogin={handleLogin}
            onForgotPassword={handleForgotPassword}
          />
        )}

        {currentScreen === "dashboard" && user && userRole === "parent" && (
          <ParentDashboard
            user={user}
            students={
              user.ogrenciAdi
                ? [
                    {
                      id: user.ogrenciId,
                      name: user.ogrenciAdi,
                      class: user.sinifAdi,
                      attendance: 95,
                      behavior: "excellent" as const,
                    },
                  ]
                : []
            }
            recentNotes={[]} // API'den çekilecek
            onNavigateToMessages={() => console.log("Navigate to messages")}
            onNavigateToReports={() => console.log("Navigate to reports")}
            onNavigateToCalendar={() => console.log("Navigate to calendar")}
            onNavigateToSettings={handleLogout}
            onSelectStudent={(id) => console.log("Selected student:", id)}
            onViewAllNotes={() => console.log("View all notes")}
          />
        )}

        {currentScreen === "dashboard" && user && userRole === "teacher" && (
          <TeacherDashboard
            user={user}
            classes={mockTeacherData.classes}
            students={mockTeacherData.students}
            stats={mockTeacherData.stats}
            onSendNote={(id) => console.log("Send note to:", id)}
            onViewStudent={(id) => console.log("View student:", id)}
            onNavigateToMessages={() => console.log("Navigate to messages")}
            onNavigateToReports={() => console.log("Navigate to reports")}
            onNavigateToAttendance={() => console.log("Navigate to attendance")}
            onNavigateToSettings={handleLogout}
            onSelectClass={(id) => console.log("Selected class:", id)}
          />
        )}
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
