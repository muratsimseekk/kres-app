import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialIcons } from "@expo/vector-icons";
import { theme } from "../../../theme";
import { Card, Avatar, Badge, Button } from "../../../components/ui";

const { width } = Dimensions.get("window");

interface GeneralInfoScreenProps {
  user: {
    name: string;
    avatar?: string;
    ogrenciAdi?: string;
    sinifAdi?: string;
  };
  students: any[];
  recentNotes: any[];
  onNavigateToMessages: () => void;
  onNavigateToReports: () => void;
  onNavigateToCalendar: () => void;
  onNavigateToSettings: () => void;
  onSelectStudent: (studentId: string) => void;
  onViewAllNotes: () => void;
}

function GeneralInfoScreen({
  user,
  students,
  recentNotes,
  onNavigateToMessages,
  onNavigateToReports,
  onNavigateToCalendar,
  onNavigateToSettings,
  onSelectStudent,
  onViewAllNotes,
}: GeneralInfoScreenProps) {
  const [selectedStudentId, setSelectedStudentId] = useState<string>(
    students[0]?.id || ""
  );

  const selectedStudent = students.find((s) => s.id === selectedStudentId);

  // Dummy data for statistics
  const dummyStats = {
    totalReports: 12,
    lastReportDate: "2025-10-05",
    averageGrade: 85,
    attendanceRate: 95,
  };

  // Dummy recent reports
  const dummyRecentReports = [
    {
      id: "1",
      title: "Haftalık Gelişim Raporu",
      date: "2025-10-05",
      teacher: "Merve Aksoy",
      content:
        "Ece bu hafta resim etkinliklerinde aktifti ve grup çalışmalarında çok iyi işbirliği yaptı.",
      grade: 95,
    },
    {
      id: "2",
      title: "Matematik Değerlendirmesi",
      date: "2025-10-03",
      teacher: "Ahmet Yılmaz",
      content: "Sayı sayma becerilerinde önemli ilerleme kaydetti.",
      grade: 88,
    },
    {
      id: "3",
      title: "Sosyal Beceriler",
      date: "2025-10-01",
      teacher: "Fatma Demir",
      content: "Arkadaşlarıyla iletişim kurma konusunda gelişme gösteriyor.",
      grade: 92,
    },
  ];

  const getGradeColor = (grade: number) => {
    if (grade >= 90) return theme.colors.success[500];
    if (grade >= 80) return theme.colors.primary[500];
    if (grade >= 70) return theme.colors.warning[500];
    return theme.colors.error[500];
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header with Student Info */}
        <LinearGradient
          colors={[theme.colors.roles.parent.main, theme.colors.primary[700]]}
          style={styles.header}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <View style={styles.headerTop}>
            <View style={styles.studentInfo}>
              <Avatar
                source={{
                  uri: "https://randomuser.me/api/portraits/kids/1.jpg",
                }}
                name={user.ogrenciAdi || "Öğrenci"}
                size={80}
                style={styles.studentAvatar}
              />
              <View style={styles.studentDetails}>
                <Text style={styles.studentName}>
                  {user.ogrenciAdi || "Ali Yılmaz"}
                </Text>
                <Text style={styles.studentClass}>
                  {user.sinifAdi || "Papatya Sınıfı A"}
                </Text>
                <Text style={styles.studentAge}>5 yaş</Text>
              </View>
            </View>
            <TouchableOpacity
              onPress={onNavigateToSettings}
              activeOpacity={0.7}
            >
              <MaterialIcons name="settings" size={24} color="white" />
            </TouchableOpacity>
          </View>
        </LinearGradient>

        {/* Statistics Cards */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Genel İstatistikler</Text>
          <View style={styles.statsRow}>
            <Card variant="elevated" style={styles.statCard}>
              <View style={styles.statIconContainer}>
                <MaterialIcons
                  name="assessment"
                  size={24}
                  color={theme.colors.primary[500]}
                />
              </View>
              <Text style={styles.statValue}>{dummyStats.totalReports}</Text>
              <Text style={styles.statLabel}>Toplam Rapor</Text>
            </Card>

            <Card variant="elevated" style={styles.statCard}>
              <View style={styles.statIconContainer}>
                <MaterialIcons
                  name="star"
                  size={24}
                  color={theme.colors.warning[500]}
                />
              </View>
              <Text style={styles.statValue}>{dummyStats.averageGrade}</Text>
              <Text style={styles.statLabel}>Ortalama Not</Text>
            </Card>
          </View>

          <View style={styles.statsRow}>
            <Card variant="elevated" style={styles.statCard}>
              <View style={styles.statIconContainer}>
                <MaterialIcons
                  name="event"
                  size={24}
                  color={theme.colors.success[500]}
                />
              </View>
              <Text style={styles.statValue}>{dummyStats.attendanceRate}%</Text>
              <Text style={styles.statLabel}>Devam Oranı</Text>
            </Card>

            <Card variant="elevated" style={styles.statCard}>
              <View style={styles.statIconContainer}>
                <MaterialIcons
                  name="trending-up"
                  size={24}
                  color={theme.colors.accent[500]}
                />
              </View>
              <Text style={styles.statValue}>3</Text>
              <Text style={styles.statLabel}>Bu Hafta</Text>
            </Card>
          </View>
        </View>

        {/* Recent Reports */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Son Raporlar</Text>
            <TouchableOpacity onPress={onViewAllNotes} activeOpacity={0.7}>
              <Text style={styles.seeAllLink}>Tümünü Gör →</Text>
            </TouchableOpacity>
          </View>

          {dummyRecentReports.map((report) => (
            <Card key={report.id} variant="outlined" style={styles.reportCard}>
              <View style={styles.reportHeader}>
                <View style={styles.reportHeaderLeft}>
                  <Text style={styles.reportTitle}>{report.title}</Text>
                  <Text style={styles.reportTeacher}>{report.teacher}</Text>
                </View>
                <View style={styles.reportRight}>
                  <Badge variant="primary" size="sm" style={styles.gradeBadge}>
                    {report.grade}
                  </Badge>
                  <Text style={styles.reportDate}>{report.date}</Text>
                </View>
              </View>
              <Text style={styles.reportContent} numberOfLines={2}>
                {report.content}
              </Text>
            </Card>
          ))}
        </View>

        {/* Tips Card */}
        <View style={styles.section}>
          <Card variant="filled" style={styles.tipCard}>
            <Text style={styles.tipIcon}>💡</Text>
            <Text style={styles.tipTitle}>İpucu</Text>
            <Text style={styles.tipText}>
              QR kod ile hızlı check-in yapabilir, öğretmenlerle anında
              iletişime geçebilirsiniz.
            </Text>
          </Card>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background.light,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: theme.spacing[8],
  },
  header: {
    paddingHorizontal: theme.spacing[6],
    paddingTop: theme.spacing[4],
    paddingBottom: theme.spacing[8],
    borderBottomLeftRadius: theme.borderRadius["2xl"],
    borderBottomRightRadius: theme.borderRadius["2xl"],
  },
  headerTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  studentInfo: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  studentAvatar: {
    marginRight: theme.spacing[4],
  },
  studentDetails: {
    flex: 1,
  },
  studentName: {
    ...theme.typography.styles.h3,
    color: theme.colors.text.inverse,
    marginBottom: theme.spacing[1],
  },
  studentClass: {
    ...theme.typography.styles.body,
    color: "rgba(255, 255, 255, 0.9)",
    marginBottom: theme.spacing[1],
  },
  studentAge: {
    ...theme.typography.styles.bodySmall,
    color: "rgba(255, 255, 255, 0.8)",
  },
  section: {
    paddingHorizontal: theme.spacing[6],
    marginTop: theme.spacing[6],
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: theme.spacing[4],
  },
  sectionTitle: {
    ...theme.typography.styles.h4,
    color: theme.colors.text.primary,
  },
  seeAllLink: {
    ...theme.typography.styles.bodySmall,
    color: theme.colors.primary[500],
    fontWeight: theme.typography.weights.semibold,
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: theme.spacing[3],
  },
  statCard: {
    flex: 1,
    marginHorizontal: theme.spacing[1],
    alignItems: "center",
    paddingVertical: theme.spacing[4],
  },
  statIconContainer: {
    marginBottom: theme.spacing[2],
  },
  statValue: {
    ...theme.typography.styles.h3,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[1],
  },
  statLabel: {
    ...theme.typography.styles.caption,
    color: theme.colors.text.tertiary,
    textAlign: "center",
    marginBottom: theme.spacing[1],
  },
  statIcon: {
    fontSize: 20,
  },
  reportCard: {
    marginBottom: theme.spacing[3],
    padding: theme.spacing[4],
  },
  reportHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: theme.spacing[2],
  },
  reportHeaderLeft: {
    flex: 1,
    marginRight: theme.spacing[2],
  },
  reportTitle: {
    ...theme.typography.styles.bodyLarge,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[1],
  },
  reportTeacher: {
    ...theme.typography.styles.caption,
    color: theme.colors.text.tertiary,
  },
  reportRight: {
    alignItems: "flex-end",
  },
  gradeBadge: {
    marginBottom: theme.spacing[1],
  },
  reportDate: {
    ...theme.typography.styles.caption,
    color: theme.colors.text.tertiary,
  },
  reportContent: {
    ...theme.typography.styles.body,
    color: theme.colors.text.secondary,
    lineHeight: 20,
  },
  tipCard: {
    padding: theme.spacing[5],
    alignItems: "center",
  },
  tipIcon: {
    fontSize: 32,
    marginBottom: theme.spacing[2],
  },
  tipTitle: {
    ...theme.typography.styles.h4,
    color: theme.colors.primary[700],
    marginBottom: theme.spacing[2],
  },
  tipText: {
    ...theme.typography.styles.body,
    color: theme.colors.text.secondary,
    textAlign: "center",
    lineHeight: 20,
  },
});

export default GeneralInfoScreen;
