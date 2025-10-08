import React, { useState } from "react";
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

interface AttendanceTabProps {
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

export default function AttendanceTab({
  user,
  students,
  recentNotes,
  onNavigateToMessages,
  onNavigateToReports,
  onNavigateToCalendar,
  onNavigateToSettings,
  onSelectStudent,
  onViewAllNotes,
}: AttendanceTabProps) {
  const [selectedMonth, setSelectedMonth] = useState<number>(
    new Date().getMonth()
  );

  // Dummy attendance data
  const dummyAttendanceData = {
    totalDays: 20,
    presentDays: 18,
    absentDays: 2,
    attendanceRate: 90,
    maxAbsenceDays: 15,
    remainingDays: 13,
    monthlyStats: [
      { month: "Ekim 2025", present: 18, absent: 2, rate: 90 },
      { month: "Eylül 2025", present: 22, absent: 0, rate: 100 },
      { month: "Ağustos 2025", present: 20, absent: 1, rate: 95 },
    ],
    dailyAttendance: [
      { date: "2025-10-01", status: "present", time: "08:30" },
      { date: "2025-10-02", status: "present", time: "08:45" },
      { date: "2025-10-03", status: "absent", reason: "Hastalık" },
      { date: "2025-10-04", status: "present", time: "08:20" },
      { date: "2025-10-05", status: "present", time: "08:35" },
      { date: "2025-10-06", status: "weekend", reason: "Hafta sonu" },
      { date: "2025-10-07", status: "weekend", reason: "Hafta sonu" },
      { date: "2025-10-08", status: "present", time: "08:25" },
      { date: "2025-10-09", status: "present", time: "08:40" },
      { date: "2025-10-10", status: "absent", reason: "Aile ziyareti" },
    ],
  };

  const months = [
    "Ocak",
    "Şubat",
    "Mart",
    "Nisan",
    "Mayıs",
    "Haziran",
    "Temmuz",
    "Ağustos",
    "Eylül",
    "Ekim",
    "Kasım",
    "Aralık",
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "present":
        return theme.colors.success[500];
      case "absent":
        return theme.colors.error[500];
      case "weekend":
        return theme.colors.text.tertiary;
      default:
        return theme.colors.text.tertiary;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "present":
        return "check-circle";
      case "absent":
        return "cancel";
      case "weekend":
        return "weekend";
      default:
        return "help";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "present":
        return "Katıldı";
      case "absent":
        return "Devamsız";
      case "weekend":
        return "Hafta sonu";
      default:
        return "Bilinmiyor";
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("tr-TR", {
      day: "numeric",
      month: "short",
    });
  };

  const getDayOfWeek = (dateString: string) => {
    const date = new Date(dateString);
    const days = ["Paz", "Pzt", "Sal", "Çar", "Per", "Cum", "Cmt"];
    return days[date.getDay()];
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      {/* Attendance Summary */}
      <View style={styles.section}>
        <Card variant="elevated" style={styles.summaryCard}>
          <View style={styles.summaryHeader}>
            <MaterialIcons
              name="calendar-today"
              size={24}
              color={theme.colors.primary[500]}
            />
            <Text style={styles.summaryTitle}>Bu Ay Özeti</Text>
          </View>
          <View style={styles.summaryStats}>
            <View style={styles.summaryStat}>
              <Text style={styles.summaryStatValue}>
                {dummyAttendanceData.attendanceRate}%
              </Text>
              <Text style={styles.summaryStatLabel}>Devam Oranı</Text>
            </View>
            <View style={styles.summaryStat}>
              <Text style={styles.summaryStatValue}>
                {dummyAttendanceData.presentDays}
              </Text>
              <Text style={styles.summaryStatLabel}>Katıldığı Gün</Text>
            </View>
            <View style={styles.summaryStat}>
              <Text style={styles.summaryStatValue}>
                {dummyAttendanceData.absentDays}
              </Text>
              <Text style={styles.summaryStatLabel}>Devamsız Gün</Text>
            </View>
          </View>
          <View style={styles.attendanceBar}>
            <View style={styles.attendanceBarTrack}>
              <View
                style={[
                  styles.attendanceBarFill,
                  {
                    width: `${dummyAttendanceData.attendanceRate}%`,
                    backgroundColor: theme.colors.success[500],
                  },
                ]}
              />
            </View>
            <Text style={styles.attendanceBarText}>
              {dummyAttendanceData.attendanceRate}% devam oranı
            </Text>
          </View>
        </Card>
      </View>

      {/* Absence Rights */}
      <View style={styles.section}>
        <Card variant="outlined" style={styles.rightsCard}>
          <View style={styles.rightsHeader}>
            <MaterialIcons
              name="info"
              size={20}
              color={theme.colors.primary[500]}
            />
            <Text style={styles.rightsTitle}>Devamsızlık Hakları</Text>
          </View>
          <View style={styles.rightsContent}>
            <View style={styles.rightsItem}>
              <Text style={styles.rightsLabel}>Toplam Devamsızlık Hakkı:</Text>
              <Text style={styles.rightsValue}>
                {dummyAttendanceData.maxAbsenceDays} gün
              </Text>
            </View>
            <View style={styles.rightsItem}>
              <Text style={styles.rightsLabel}>Kullanılan Hak:</Text>
              <Text
                style={[styles.rightsValue, { color: theme.colors.error[500] }]}
              >
                {dummyAttendanceData.absentDays} gün
              </Text>
            </View>
            <View style={styles.rightsItem}>
              <Text style={styles.rightsLabel}>Kalan Hak:</Text>
              <Text
                style={[
                  styles.rightsValue,
                  { color: theme.colors.success[500] },
                ]}
              >
                {dummyAttendanceData.remainingDays} gün
              </Text>
            </View>
          </View>
        </Card>
      </View>

      {/* Monthly Stats */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Aylık İstatistikler</Text>
        {dummyAttendanceData.monthlyStats.map((stat, index) => (
          <Card key={index} variant="outlined" style={styles.monthlyStatCard}>
            <View style={styles.monthlyStatHeader}>
              <Text style={styles.monthlyStatMonth}>{stat.month}</Text>
              <Badge
                variant="primary"
                size="sm"
                style={[
                  styles.monthlyStatBadge,
                  {
                    backgroundColor: getStatusColor(
                      stat.rate >= 90 ? "present" : "absent"
                    ),
                  },
                ]}
              >
                {stat.rate}%
              </Badge>
            </View>
            <View style={styles.monthlyStatDetails}>
              <View style={styles.monthlyStatDetail}>
                <MaterialIcons
                  name="check-circle"
                  size={16}
                  color={theme.colors.success[500]}
                />
                <Text style={styles.monthlyStatDetailText}>
                  {stat.present} gün katıldı
                </Text>
              </View>
              <View style={styles.monthlyStatDetail}>
                <MaterialIcons
                  name="cancel"
                  size={16}
                  color={theme.colors.error[500]}
                />
                <Text style={styles.monthlyStatDetailText}>
                  {stat.absent} gün devamsız
                </Text>
              </View>
            </View>
          </Card>
        ))}
      </View>

      {/* Daily Attendance */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Günlük Devam Durumu</Text>
        {dummyAttendanceData.dailyAttendance.map((day, index) => (
          <Card
            key={index}
            variant="outlined"
            style={styles.dailyAttendanceCard}
          >
            <View style={styles.dailyAttendanceHeader}>
              <View style={styles.dailyAttendanceDate}>
                <Text style={styles.dailyAttendanceDay}>
                  {formatDate(day.date)}
                </Text>
                <Text style={styles.dailyAttendanceDayOfWeek}>
                  {getDayOfWeek(day.date)}
                </Text>
              </View>
              <View style={styles.dailyAttendanceStatus}>
                <MaterialIcons
                  name={getStatusIcon(day.status) as any}
                  size={20}
                  color={getStatusColor(day.status)}
                />
                <Text
                  style={[
                    styles.dailyAttendanceStatusText,
                    { color: getStatusColor(day.status) },
                  ]}
                >
                  {getStatusText(day.status)}
                </Text>
              </View>
            </View>
            {day.time && (
              <Text style={styles.dailyAttendanceTime}>
                Giriş saati: {day.time}
              </Text>
            )}
            {day.reason && (
              <Text style={styles.dailyAttendanceReason}>{day.reason}</Text>
            )}
          </Card>
        ))}
      </View>

      {/* Tips */}
      <View style={styles.section}>
        <Card
          variant="filled"
          style={[
            styles.tipCard,
            { backgroundColor: theme.colors.primary[50] },
          ]}
        >
          <MaterialIcons
            name="lightbulb"
            size={24}
            color={theme.colors.primary[500]}
          />
          <View style={styles.tipContent}>
            <Text style={styles.tipTitle}>Devam Oranı Hakkında</Text>
            <Text style={styles.tipText}>
              Düzenli okula devam, çocuğunuzun akademik ve sosyal gelişimi için
              çok önemlidir. %90 ve üzeri devam oranı hedeflenmelidir.
            </Text>
          </View>
        </Card>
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
  sectionTitle: {
    ...theme.typography.styles.h4,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[4],
  },
  summaryCard: {
    padding: theme.spacing[4],
  },
  summaryHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: theme.spacing[3],
  },
  summaryTitle: {
    ...theme.typography.styles.h4,
    color: theme.colors.primary[700],
    marginLeft: theme.spacing[2],
  },
  summaryStats: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: theme.spacing[4],
  },
  summaryStat: {
    alignItems: "center",
  },
  summaryStatValue: {
    ...theme.typography.styles.h3,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[1],
  },
  summaryStatLabel: {
    ...theme.typography.styles.caption,
    color: theme.colors.text.secondary,
  },
  attendanceBar: {
    marginTop: theme.spacing[2],
  },
  attendanceBarTrack: {
    height: 8,
    backgroundColor: theme.colors.border.light,
    borderRadius: theme.borderRadius.sm,
    overflow: "hidden",
    marginBottom: theme.spacing[2],
  },
  attendanceBarFill: {
    height: "100%",
    borderRadius: theme.borderRadius.sm,
  },
  attendanceBarText: {
    ...theme.typography.styles.caption,
    color: theme.colors.text.secondary,
    textAlign: "center",
  },
  rightsCard: {
    padding: theme.spacing[4],
  },
  rightsHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: theme.spacing[3],
  },
  rightsTitle: {
    ...theme.typography.styles.h4,
    color: theme.colors.primary[700],
    marginLeft: theme.spacing[2],
  },
  rightsContent: {
    marginTop: theme.spacing[2],
  },
  rightsItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: theme.spacing[2],
  },
  rightsLabel: {
    ...theme.typography.styles.body,
    color: theme.colors.text.secondary,
  },
  rightsValue: {
    ...theme.typography.styles.bodyLarge,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.text.primary,
  },
  monthlyStatCard: {
    marginBottom: theme.spacing[3],
    padding: theme.spacing[4],
  },
  monthlyStatHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: theme.spacing[2],
  },
  monthlyStatMonth: {
    ...theme.typography.styles.bodyLarge,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.text.primary,
  },
  monthlyStatBadge: {
    backgroundColor: theme.colors.primary[500],
  },
  monthlyStatDetails: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  monthlyStatDetail: {
    flexDirection: "row",
    alignItems: "center",
  },
  monthlyStatDetailText: {
    ...theme.typography.styles.bodySmall,
    color: theme.colors.text.secondary,
    marginLeft: theme.spacing[1],
  },
  dailyAttendanceCard: {
    marginBottom: theme.spacing[2],
    padding: theme.spacing[3],
  },
  dailyAttendanceHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: theme.spacing[1],
  },
  dailyAttendanceDate: {
    flex: 1,
  },
  dailyAttendanceDay: {
    ...theme.typography.styles.bodyLarge,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.text.primary,
  },
  dailyAttendanceDayOfWeek: {
    ...theme.typography.styles.caption,
    color: theme.colors.text.tertiary,
  },
  dailyAttendanceStatus: {
    flexDirection: "row",
    alignItems: "center",
  },
  dailyAttendanceStatusText: {
    ...theme.typography.styles.bodySmall,
    fontWeight: theme.typography.weights.semibold,
    marginLeft: theme.spacing[1],
  },
  dailyAttendanceTime: {
    ...theme.typography.styles.caption,
    color: theme.colors.text.secondary,
    marginTop: theme.spacing[1],
  },
  dailyAttendanceReason: {
    ...theme.typography.styles.caption,
    color: theme.colors.text.secondary,
    fontStyle: "italic",
    marginTop: theme.spacing[1],
  },
  tipCard: {
    padding: theme.spacing[4],
    flexDirection: "row",
    alignItems: "flex-start",
  },
  tipContent: {
    marginLeft: theme.spacing[2],
    flex: 1,
  },
  tipTitle: {
    ...theme.typography.styles.h4,
    color: theme.colors.primary[700],
    marginBottom: theme.spacing[1],
  },
  tipText: {
    ...theme.typography.styles.body,
    color: theme.colors.text.secondary,
    lineHeight: 20,
  },
});
