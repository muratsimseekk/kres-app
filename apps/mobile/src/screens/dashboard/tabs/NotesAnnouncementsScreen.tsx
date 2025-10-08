import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialIcons } from "@expo/vector-icons";
import { theme } from "../../../theme";
import { Card, Avatar, Badge, Button } from "../../../components/ui";

const { width } = Dimensions.get("window");

interface NotesAnnouncementsScreenProps {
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

export default function NotesAnnouncementsScreen({
  user,
  students,
  recentNotes,
  onNavigateToMessages,
  onNavigateToReports,
  onNavigateToCalendar,
  onNavigateToSettings,
  onSelectStudent,
  onViewAllNotes,
}: NotesAnnouncementsScreenProps) {
  const [activeTab, setActiveTab] = useState<"grades" | "announcements">(
    "grades"
  );

  // Dummy grades data
  const dummyGrades = [
    {
      id: "1",
      teacher: {
        name: "Merve Aksoy",
        branch: "Resim",
        avatar: "https://randomuser.me/api/portraits/women/1.jpg",
      },
      exam: "Renkli Kalem Çalışması",
      grade: 95,
      maxGrade: 100,
      date: "2025-10-05",
      comment: "Çok yaratıcı ve dikkatli çalışma",
    },
    {
      id: "2",
      teacher: {
        name: "Ahmet Yılmaz",
        branch: "Matematik",
        avatar: "https://randomuser.me/api/portraits/men/1.jpg",
      },
      exam: "Sayı Sayma Testi",
      grade: 88,
      maxGrade: 100,
      date: "2025-10-03",
      comment: "1-10 arası sayıları başarıyla sayabiliyor",
    },
    {
      id: "3",
      teacher: {
        name: "Fatma Demir",
        branch: "Sosyal Gelişim",
        avatar: "https://randomuser.me/api/portraits/women/2.jpg",
      },
      exam: "Paylaşım Becerileri",
      grade: 92,
      maxGrade: 100,
      date: "2025-10-01",
      comment: "Arkadaşlarıyla oyuncak paylaşımında iyileşme",
    },
    {
      id: "4",
      teacher: {
        name: "Mehmet Kaya",
        branch: "Beden Eğitimi",
        avatar: "https://randomuser.me/api/portraits/men/2.jpg",
      },
      exam: "Koşu ve Zıplama",
      grade: 90,
      maxGrade: 100,
      date: "2025-09-28",
      comment: "Fiziksel koordinasyonu gelişiyor",
    },
    {
      id: "5",
      teacher: {
        name: "Ayşe Özkan",
        branch: "Türkçe",
        avatar: "https://randomuser.me/api/portraits/women/3.jpg",
      },
      exam: "Kelime Dağarcığı",
      grade: 87,
      maxGrade: 100,
      date: "2025-09-25",
      comment: "Yeni kelimeler öğrenmeye istekli",
    },
  ];

  // Dummy announcements data
  const dummyAnnouncements = [
    {
      id: "1",
      title: "Okul Gezisi Duyurusu",
      content:
        "Bu hafta sonu Hayvanat Bahçesi gezisi düzenlenecektir. Gezi için izin formlarını doldurmayı unutmayın.",
      author: {
        name: "Müdür Ayşe Yılmaz",
        role: "Okul Müdürü",
        avatar: "https://randomuser.me/api/portraits/women/4.jpg",
      },
      date: "2025-10-06",
      priority: "high",
      category: "gezi",
    },
    {
      id: "2",
      title: "Veliler Günü Etkinliği",
      content:
        "15 Ekim'de Veliler Günü etkinliği düzenlenecektir. Tüm velilerimiz davetlidir.",
      author: {
        name: "Öğretmen Merve Aksoy",
        role: "Sınıf Öğretmeni",
        avatar: "https://randomuser.me/api/portraits/women/1.jpg",
      },
      date: "2025-10-04",
      priority: "medium",
      category: "etkinlik",
    },
    {
      id: "3",
      title: "Hafta Sonu Ödevi",
      content:
        "Bu hafta sonu çocuklarınızla birlikte doğa yürüyüşü yapmanızı ve fotoğraflarını paylaşmanızı rica ediyoruz.",
      author: {
        name: "Öğretmen Ahmet Yılmaz",
        role: "Doğa Bilimleri",
        avatar: "https://randomuser.me/api/portraits/men/1.jpg",
      },
      date: "2025-10-02",
      priority: "low",
      category: "ödev",
    },
  ];

  const getGradeColor = (grade: number) => {
    if (grade >= 90) return theme.colors.success[500];
    if (grade >= 80) return theme.colors.primary[500];
    if (grade >= 70) return theme.colors.warning[500];
    return theme.colors.error[500];
  };

  const getGradeIcon = (grade: number) => {
    if (grade >= 90) return "star";
    if (grade >= 80) return "thumb-up";
    if (grade >= 70) return "check";
    return "warning";
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return theme.colors.error[500];
      case "medium":
        return theme.colors.warning[500];
      case "low":
        return theme.colors.success[500];
      default:
        return theme.colors.text.tertiary;
    }
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case "high":
        return "priority-high";
      case "medium":
        return "info";
      case "low":
        return "check-circle";
      default:
        return "help";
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

  const getAverageGrade = () => {
    const total = dummyGrades.reduce((sum, grade) => sum + grade.grade, 0);
    return Math.round(total / dummyGrades.length);
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Notlar & Duyurular</Text>
          <Text style={styles.headerSubtitle}>
            {user.ogrenciAdi || "Öğrencinizin"} akademik durumu ve önemli
            duyurular
          </Text>
        </View>

        {/* Tab Navigation */}
        <View style={styles.section}>
          <View style={styles.tabContainer}>
            <TouchableOpacity
              onPress={() => setActiveTab("grades")}
              style={[
                styles.tabButton,
                activeTab === "grades" && styles.tabButtonActive,
              ]}
            >
              <MaterialIcons
                name="school"
                size={20}
                color={
                  activeTab === "grades"
                    ? theme.colors.primary[500]
                    : theme.colors.text.tertiary
                }
              />
              <Text
                style={[
                  styles.tabButtonText,
                  activeTab === "grades" && styles.tabButtonTextActive,
                ]}
              >
                Sınav Notları
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setActiveTab("announcements")}
              style={[
                styles.tabButton,
                activeTab === "announcements" && styles.tabButtonActive,
              ]}
            >
              <MaterialIcons
                name="campaign"
                size={20}
                color={
                  activeTab === "announcements"
                    ? theme.colors.primary[500]
                    : theme.colors.text.tertiary
                }
              />
              <Text
                style={[
                  styles.tabButtonText,
                  activeTab === "announcements" && styles.tabButtonTextActive,
                ]}
              >
                Duyurular
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Grades Tab */}
        {activeTab === "grades" && (
          <>
            {/* Grades Summary */}
            <View style={styles.section}>
              <Card variant="elevated" style={styles.summaryCard}>
                <View style={styles.summaryHeader}>
                  <MaterialIcons
                    name="analytics"
                    size={24}
                    color={theme.colors.primary[500]}
                  />
                  <Text style={styles.summaryTitle}>Not Özeti</Text>
                </View>
                <View style={styles.summaryStats}>
                  <View style={styles.summaryStat}>
                    <Text style={styles.summaryStatValue}>
                      {getAverageGrade()}
                    </Text>
                    <Text style={styles.summaryStatLabel}>Ortalama</Text>
                  </View>
                  <View style={styles.summaryStat}>
                    <Text style={styles.summaryStatValue}>
                      {dummyGrades.length}
                    </Text>
                    <Text style={styles.summaryStatLabel}>Toplam Sınav</Text>
                  </View>
                  <View style={styles.summaryStat}>
                    <Text style={styles.summaryStatValue}>
                      {dummyGrades.filter((g) => g.grade >= 90).length}
                    </Text>
                    <Text style={styles.summaryStatLabel}>Yüksek Not</Text>
                  </View>
                </View>
              </Card>
            </View>

            {/* Grades List */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Sınav Notları</Text>
              {dummyGrades.map((grade) => (
                <Card
                  key={grade.id}
                  variant="outlined"
                  style={styles.gradeCard}
                >
                  <View style={styles.gradeHeader}>
                    <View style={styles.gradeHeaderLeft}>
                      <Avatar
                        source={{ uri: grade.teacher.avatar }}
                        name={grade.teacher.name}
                        size={40}
                      />
                      <View style={styles.gradeTeacherInfo}>
                        <Text style={styles.gradeTeacherName}>
                          {grade.teacher.name}
                        </Text>
                        <Text style={styles.gradeTeacherBranch}>
                          {grade.teacher.branch}
                        </Text>
                      </View>
                    </View>
                    <View style={styles.gradeHeaderRight}>
                      <View style={styles.gradeScore}>
                        <Text
                          style={[
                            styles.gradeScoreText,
                            { color: getGradeColor(grade.grade) },
                          ]}
                        >
                          {grade.grade}
                        </Text>
                        <Text style={styles.gradeScoreMax}>
                          /{grade.maxGrade}
                        </Text>
                      </View>
                      <MaterialIcons
                        name={getGradeIcon(grade.grade) as any}
                        size={20}
                        color={getGradeColor(grade.grade)}
                      />
                    </View>
                  </View>

                  <Text style={styles.gradeExamName}>{grade.exam}</Text>
                  <Text style={styles.gradeComment}>{grade.comment}</Text>
                  <Text style={styles.gradeDate}>{formatDate(grade.date)}</Text>
                </Card>
              ))}
            </View>
          </>
        )}

        {/* Announcements Tab */}
        {activeTab === "announcements" && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Duyurular</Text>
            {dummyAnnouncements.map((announcement) => (
              <Card
                key={announcement.id}
                variant="elevated"
                style={styles.announcementCard}
              >
                <View style={styles.announcementHeader}>
                  <View style={styles.announcementHeaderLeft}>
                    <Avatar
                      source={{ uri: announcement.author.avatar }}
                      name={announcement.author.name}
                      size={40}
                    />
                    <View style={styles.announcementAuthorInfo}>
                      <Text style={styles.announcementAuthorName}>
                        {announcement.author.name}
                      </Text>
                      <Text style={styles.announcementAuthorRole}>
                        {announcement.author.role}
                      </Text>
                    </View>
                  </View>
                  <View style={styles.announcementHeaderRight}>
                    <MaterialIcons
                      name={getPriorityIcon(announcement.priority) as any}
                      size={16}
                      color={getPriorityColor(announcement.priority)}
                    />
                    <Badge
                      variant="primary"
                      size="sm"
                      style={[
                        styles.priorityBadge,
                        {
                          backgroundColor: getPriorityColor(
                            announcement.priority
                          ),
                        },
                      ]}
                    >
                      {announcement.priority === "high"
                        ? "Yüksek"
                        : announcement.priority === "medium"
                          ? "Orta"
                          : "Düşük"}
                    </Badge>
                  </View>
                </View>

                <Text style={styles.announcementTitle}>
                  {announcement.title}
                </Text>
                <Text style={styles.announcementContent}>
                  {announcement.content}
                </Text>
                <Text style={styles.announcementDate}>
                  {formatDate(announcement.date)}
                </Text>
              </Card>
            ))}
          </View>
        )}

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
              <Text style={styles.tipTitle}>Notlar Hakkında</Text>
              <Text style={styles.tipText}>
                Çocuğunuzun notları sadece akademik başarıyı değil, aynı zamanda
                sosyal ve duygusal gelişimini de yansıtır. Düzenli takip
                önemlidir.
              </Text>
            </View>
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
    paddingBottom: theme.spacing[4],
  },
  headerTitle: {
    ...theme.typography.styles.h3,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[1],
  },
  headerSubtitle: {
    ...theme.typography.styles.body,
    color: theme.colors.text.secondary,
  },
  section: {
    paddingHorizontal: theme.spacing[6],
    marginTop: theme.spacing[4],
  },
  sectionTitle: {
    ...theme.typography.styles.h4,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[4],
  },
  tabContainer: {
    flexDirection: "row",
    backgroundColor: theme.colors.background.light,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing[1],
  },
  tabButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: theme.spacing[3],
    paddingHorizontal: theme.spacing[4],
    borderRadius: theme.borderRadius.md,
  },
  tabButtonActive: {
    backgroundColor: theme.colors.primary[50],
  },
  tabButtonText: {
    ...theme.typography.styles.bodySmall,
    color: theme.colors.text.tertiary,
    marginLeft: theme.spacing[1],
    fontWeight: theme.typography.weights.medium,
  },
  tabButtonTextActive: {
    color: theme.colors.primary[500],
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
  gradeCard: {
    marginBottom: theme.spacing[3],
    padding: theme.spacing[4],
  },
  gradeHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: theme.spacing[3],
  },
  gradeHeaderLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  gradeTeacherInfo: {
    marginLeft: theme.spacing[2],
  },
  gradeTeacherName: {
    ...theme.typography.styles.bodySmall,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.text.primary,
  },
  gradeTeacherBranch: {
    ...theme.typography.styles.caption,
    color: theme.colors.text.tertiary,
  },
  gradeHeaderRight: {
    flexDirection: "row",
    alignItems: "center",
  },
  gradeScore: {
    flexDirection: "row",
    alignItems: "baseline",
    marginRight: theme.spacing[2],
  },
  gradeScoreText: {
    ...theme.typography.styles.h3,
    fontWeight: theme.typography.weights.bold,
  },
  gradeScoreMax: {
    ...theme.typography.styles.body,
    color: theme.colors.text.tertiary,
  },
  gradeExamName: {
    ...theme.typography.styles.bodyLarge,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[2],
  },
  gradeComment: {
    ...theme.typography.styles.body,
    color: theme.colors.text.secondary,
    marginBottom: theme.spacing[2],
    lineHeight: 20,
  },
  gradeDate: {
    ...theme.typography.styles.caption,
    color: theme.colors.text.tertiary,
  },
  announcementCard: {
    marginBottom: theme.spacing[3],
    padding: theme.spacing[4],
  },
  announcementHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: theme.spacing[3],
  },
  announcementHeaderLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    marginRight: theme.spacing[2],
  },
  announcementAuthorInfo: {
    marginLeft: theme.spacing[2],
  },
  announcementAuthorName: {
    ...theme.typography.styles.bodySmall,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.text.primary,
  },
  announcementAuthorRole: {
    ...theme.typography.styles.caption,
    color: theme.colors.text.tertiary,
  },
  announcementHeaderRight: {
    flexDirection: "row",
    alignItems: "center",
  },
  priorityBadge: {
    marginLeft: theme.spacing[1],
  },
  announcementTitle: {
    ...theme.typography.styles.h4,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[2],
  },
  announcementContent: {
    ...theme.typography.styles.body,
    color: theme.colors.text.secondary,
    lineHeight: 20,
    marginBottom: theme.spacing[2],
  },
  announcementDate: {
    ...theme.typography.styles.caption,
    color: theme.colors.text.tertiary,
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
