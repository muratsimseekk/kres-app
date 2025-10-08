import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialIcons } from "@expo/vector-icons";
import { theme } from "../../../theme";
import { Card, Avatar, Badge } from "../../../components/ui";

interface GeneralTabProps {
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

export default function GeneralTab({
  user,
  students,
  recentNotes,
  onNavigateToMessages,
  onNavigateToReports,
  onNavigateToCalendar,
  onNavigateToSettings,
  onSelectStudent,
  onViewAllNotes,
}: GeneralTabProps) {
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
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      {/* Statistics Cards */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Genel İstatistikler</Text>
        <View style={styles.statsGrid}>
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
              <View style={styles.reportHeaderRight}>
                <Badge
                  variant="primary"
                  size="sm"
                  style={[
                    styles.gradeBadge,
                    { backgroundColor: getGradeColor(report.grade) },
                  ]}
                >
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

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Hızlı Erişim</Text>
        <View style={styles.quickActionsGrid}>
          <TouchableOpacity
            onPress={onNavigateToMessages}
            activeOpacity={0.7}
            style={styles.quickActionButton}
          >
            <Card variant="elevated" style={styles.quickActionCard}>
              <View
                style={[
                  styles.quickActionIcon,
                  { backgroundColor: `${theme.colors.primary[500]}15` },
                ]}
              >
                <MaterialIcons
                  name="chat"
                  size={24}
                  color={theme.colors.primary[500]}
                />
              </View>
              <Text style={styles.quickActionTitle}>Mesajlar</Text>
            </Card>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={onNavigateToReports}
            activeOpacity={0.7}
            style={styles.quickActionButton}
          >
            <Card variant="elevated" style={styles.quickActionCard}>
              <View
                style={[
                  styles.quickActionIcon,
                  { backgroundColor: `${theme.colors.secondary[500]}15` },
                ]}
              >
                <MaterialIcons
                  name="assessment"
                  size={24}
                  color={theme.colors.secondary[500]}
                />
              </View>
              <Text style={styles.quickActionTitle}>Raporlar</Text>
            </Card>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={onNavigateToCalendar}
            activeOpacity={0.7}
            style={styles.quickActionButton}
          >
            <Card variant="elevated" style={styles.quickActionCard}>
              <View
                style={[
                  styles.quickActionIcon,
                  { backgroundColor: `${theme.colors.accent[500]}15` },
                ]}
              >
                <MaterialIcons
                  name="event"
                  size={24}
                  color={theme.colors.accent[500]}
                />
              </View>
              <Text style={styles.quickActionTitle}>Takvim</Text>
            </Card>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={onNavigateToSettings}
            activeOpacity={0.7}
            style={styles.quickActionButton}
          >
            <Card variant="elevated" style={styles.quickActionCard}>
              <View
                style={[
                  styles.quickActionIcon,
                  { backgroundColor: `${theme.colors.text.tertiary}15` },
                ]}
              >
                <MaterialIcons
                  name="settings"
                  size={24}
                  color={theme.colors.text.tertiary}
                />
              </View>
              <Text style={styles.quickActionTitle}>Ayarlar</Text>
            </Card>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: theme.spacing[8],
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
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginHorizontal: -theme.spacing[2],
  },
  statCard: {
    width: "48%",
    margin: theme.spacing[1],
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
  reportHeaderRight: {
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
  quickActionsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginHorizontal: -theme.spacing[2],
  },
  quickActionButton: {
    width: "50%",
    padding: theme.spacing[2],
  },
  quickActionCard: {
    alignItems: "center",
    paddingVertical: theme.spacing[4],
  },
  quickActionIcon: {
    width: 48,
    height: 48,
    borderRadius: theme.borderRadius.full,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: theme.spacing[2],
  },
  quickActionTitle: {
    ...theme.typography.styles.bodySmall,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.text.primary,
  },
});
