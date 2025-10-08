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

interface ExamsTabProps {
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

export default function ExamsTab({
  user,
  students,
  recentNotes,
  onNavigateToMessages,
  onNavigateToReports,
  onNavigateToCalendar,
  onNavigateToSettings,
  onSelectStudent,
  onViewAllNotes,
}: ExamsTabProps) {
  const [selectedMonth, setSelectedMonth] = useState<number>(
    new Date().getMonth()
  );

  // Dummy exam schedule data
  const dummyExamSchedule = [
    {
      id: "1",
      date: "2025-10-15",
      subject: "Matematik",
      teacher: "Ahmet Yılmaz",
      type: "Yazılı Sınav",
      duration: "40 dakika",
      location: "Sınıf 101",
      description: "Sayılar ve basit toplama işlemleri",
      status: "upcoming",
    },
    {
      id: "2",
      date: "2025-10-18",
      subject: "Fen Bilgisi",
      teacher: "Ayşe Özkan",
      type: "Proje Sunumu",
      duration: "30 dakika",
      location: "Sınıf 101",
      description: "Doğa ve çevre konuları",
      status: "upcoming",
    },
    {
      id: "3",
      date: "2025-10-22",
      subject: "Türkçe",
      teacher: "Fatma Demir",
      type: "Sözlü Sınav",
      duration: "20 dakika",
      location: "Sınıf 101",
      description: "Kelime dağarcığı ve hikaye anlatma",
      status: "upcoming",
    },
    {
      id: "4",
      date: "2025-10-25",
      subject: "Resim",
      teacher: "Merve Aksoy",
      type: "Pratik Sınav",
      duration: "60 dakika",
      location: "Sanat Atölyesi",
      description: "Yaratıcı resim çalışması",
      status: "upcoming",
    },
    {
      id: "5",
      date: "2025-10-28",
      subject: "Beden Eğitimi",
      teacher: "Mehmet Kaya",
      type: "Performans Değerlendirmesi",
      duration: "45 dakika",
      location: "Spor Salonu",
      description: "Koşu ve zıplama becerileri",
      status: "upcoming",
    },
  ];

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
      case "upcoming":
        return theme.colors.primary[500];
      case "completed":
        return theme.colors.success[500];
      case "missed":
        return theme.colors.error[500];
      default:
        return theme.colors.text.tertiary;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "upcoming":
        return "schedule";
      case "completed":
        return "check-circle";
      case "missed":
        return "cancel";
      default:
        return "help";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "upcoming":
        return "Yaklaşan";
      case "completed":
        return "Tamamlandı";
      case "missed":
        return "Kaçırıldı";
      default:
        return "Bilinmiyor";
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "Yazılı Sınav":
        return theme.colors.primary[500];
      case "Sözlü Sınav":
        return theme.colors.secondary[500];
      case "Pratik Sınav":
        return theme.colors.accent[500];
      case "Proje Sunumu":
        return theme.colors.success[500];
      case "Performans Değerlendirmesi":
        return theme.colors.warning[500];
      default:
        return theme.colors.text.tertiary;
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("tr-TR", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const getDayOfWeek = (dateString: string) => {
    const date = new Date(dateString);
    const days = [
      "Pazar",
      "Pazartesi",
      "Salı",
      "Çarşamba",
      "Perşembe",
      "Cuma",
      "Cumartesi",
    ];
    return days[date.getDay()];
  };

  const getDaysUntilExam = (dateString: string) => {
    const examDate = new Date(dateString);
    const today = new Date();
    const diffTime = examDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      {/* Exam Summary */}
      <View style={styles.section}>
        <Card variant="elevated" style={styles.summaryCard}>
          <View style={styles.summaryHeader}>
            <MaterialIcons
              name="help-outline"
              size={24}
              color={theme.colors.primary[500]}
            />
            <Text style={styles.summaryTitle}>Sınav Takvimi</Text>
          </View>
          <View style={styles.summaryStats}>
            <View style={styles.summaryStat}>
              <Text style={styles.summaryStatValue}>
                {dummyExamSchedule.length}
              </Text>
              <Text style={styles.summaryStatLabel}>Toplam Sınav</Text>
            </View>
            <View style={styles.summaryStat}>
              <Text style={styles.summaryStatValue}>
                {
                  dummyExamSchedule.filter(
                    (exam) => getDaysUntilExam(exam.date) <= 7
                  ).length
                }
              </Text>
              <Text style={styles.summaryStatLabel}>Bu Hafta</Text>
            </View>
            <View style={styles.summaryStat}>
              <Text style={styles.summaryStatValue}>
                {
                  dummyExamSchedule.filter(
                    (exam) => getDaysUntilExam(exam.date) <= 3
                  ).length
                }
              </Text>
              <Text style={styles.summaryStatLabel}>Yaklaşan</Text>
            </View>
          </View>
        </Card>
      </View>

      {/* Upcoming Exams */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Yaklaşan Sınavlar</Text>
        {dummyExamSchedule.map((exam) => (
          <Card key={exam.id} variant="elevated" style={styles.examCard}>
            <View style={styles.examHeader}>
              <View style={styles.examHeaderLeft}>
                <View style={styles.examDateContainer}>
                  <Text style={styles.examDate}>{formatDate(exam.date)}</Text>
                  <Text style={styles.examDayOfWeek}>
                    {getDayOfWeek(exam.date)}
                  </Text>
                </View>
                <View style={styles.examSubjectContainer}>
                  <Text style={styles.examSubject}>{exam.subject}</Text>
                  <Text style={styles.examTeacher}>{exam.teacher}</Text>
                </View>
              </View>
              <View style={styles.examHeaderRight}>
                <Badge
                  variant="primary"
                  size="sm"
                  style={[
                    styles.statusBadge,
                    { backgroundColor: getStatusColor(exam.status) },
                  ]}
                >
                  {getStatusText(exam.status)}
                </Badge>
                <Text style={styles.daysUntil}>
                  {getDaysUntilExam(exam.date) > 0
                    ? `${getDaysUntilExam(exam.date)} gün kaldı`
                    : "Bugün"}
                </Text>
              </View>
            </View>

            <View style={styles.examDetails}>
              <View style={styles.examDetailRow}>
                <MaterialIcons
                  name="schedule"
                  size={16}
                  color={theme.colors.text.tertiary}
                />
                <Text style={styles.examDetailText}>{exam.duration}</Text>
              </View>
              <View style={styles.examDetailRow}>
                <MaterialIcons
                  name="location-on"
                  size={16}
                  color={theme.colors.text.tertiary}
                />
                <Text style={styles.examDetailText}>{exam.location}</Text>
              </View>
              <View style={styles.examDetailRow}>
                <MaterialIcons
                  name="description"
                  size={16}
                  color={theme.colors.text.tertiary}
                />
                <Text style={styles.examDetailText}>{exam.description}</Text>
              </View>
            </View>

            <View style={styles.examFooter}>
              <Badge
                variant="primary"
                size="sm"
                style={[
                  styles.typeBadge,
                  { backgroundColor: getTypeColor(exam.type) },
                ]}
              >
                {exam.type}
              </Badge>
              <View style={styles.examActions}>
                <TouchableOpacity style={styles.actionButton}>
                  <MaterialIcons
                    name="notifications"
                    size={16}
                    color={theme.colors.primary[500]}
                  />
                  <Text style={styles.actionButtonText}>Hatırlat</Text>
                </TouchableOpacity>
              </View>
            </View>
          </Card>
        ))}
      </View>

      {/* Exam Tips */}
      <View style={styles.section}>
        <Card
          variant="filled"
          style={[
            styles.tipCard,
            { backgroundColor: theme.colors.primary[50] },
          ]}
        >
          <MaterialIcons
            name="school"
            size={24}
            color={theme.colors.primary[500]}
          />
          <View style={styles.tipContent}>
            <Text style={styles.tipTitle}>Sınav Hazırlığı İpuçları</Text>
            <Text style={styles.tipText}>
              • Çocuğunuzla birlikte düzenli çalışma saatleri belirleyin{"\n"}•
              Sınav öncesi yeterli uyku almasını sağlayın{"\n"}• Sınav günü
              rahat kıyafetler giydirin{"\n"}• Başarı odaklı değil, öğrenme
              odaklı yaklaşım sergileyin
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
  examCard: {
    marginBottom: theme.spacing[4],
    padding: theme.spacing[4],
  },
  examHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: theme.spacing[3],
  },
  examHeaderLeft: {
    flex: 1,
    marginRight: theme.spacing[2],
  },
  examDateContainer: {
    marginBottom: theme.spacing[2],
  },
  examDate: {
    ...theme.typography.styles.bodyLarge,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.text.primary,
  },
  examDayOfWeek: {
    ...theme.typography.styles.caption,
    color: theme.colors.text.tertiary,
  },
  examSubjectContainer: {
    marginBottom: theme.spacing[1],
  },
  examSubject: {
    ...theme.typography.styles.h4,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[1],
  },
  examTeacher: {
    ...theme.typography.styles.body,
    color: theme.colors.text.secondary,
  },
  examHeaderRight: {
    alignItems: "flex-end",
  },
  statusBadge: {
    marginBottom: theme.spacing[1],
  },
  daysUntil: {
    ...theme.typography.styles.caption,
    color: theme.colors.text.tertiary,
  },
  examDetails: {
    marginBottom: theme.spacing[3],
  },
  examDetailRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: theme.spacing[1],
  },
  examDetailText: {
    ...theme.typography.styles.body,
    color: theme.colors.text.secondary,
    marginLeft: theme.spacing[1],
  },
  examFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: theme.spacing[3],
    borderTopWidth: 1,
    borderTopColor: theme.colors.border.light,
  },
  typeBadge: {
    backgroundColor: theme.colors.primary[500],
  },
  examActions: {
    flexDirection: "row",
  },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: theme.spacing[2],
    paddingVertical: theme.spacing[1],
    borderRadius: theme.borderRadius.sm,
    backgroundColor: theme.colors.primary[50],
  },
  actionButtonText: {
    ...theme.typography.styles.caption,
    color: theme.colors.primary[500],
    marginLeft: theme.spacing[1],
    fontWeight: theme.typography.weights.semibold,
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
    marginBottom: theme.spacing[2],
  },
  tipText: {
    ...theme.typography.styles.body,
    color: theme.colors.text.secondary,
    lineHeight: 20,
  },
});
