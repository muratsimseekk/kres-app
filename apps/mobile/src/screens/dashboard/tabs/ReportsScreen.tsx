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

interface ReportsScreenProps {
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

export default function ReportsScreen({
  user,
  students,
  recentNotes,
  onNavigateToMessages,
  onNavigateToReports,
  onNavigateToCalendar,
  onNavigateToSettings,
  onSelectStudent,
  onViewAllNotes,
}: ReportsScreenProps) {
  const [selectedFilter, setSelectedFilter] = useState<string>("all");

  // Dummy reports data
  const dummyReports = [
    {
      id: "1",
      title: "Haftalık Gelişim Raporu",
      content:
        "Ece bu hafta resim etkinliklerinde aktifti ve grup çalışmalarında çok iyi işbirliği yaptı. Özellikle renkli kalemlerle çalışırken yaratıcılığını gösterdi.",
      date: "2025-10-05",
      teacher: {
        name: "Merve Aksoy",
        branch: "Resim",
        avatar: "https://randomuser.me/api/portraits/women/1.jpg",
      },
      grade: 95,
      type: "development",
      status: "completed",
    },
    {
      id: "2",
      title: "Matematik Değerlendirmesi",
      content:
        "Sayı sayma becerilerinde önemli ilerleme kaydetti. 1-10 arası sayıları tanıyor ve basit toplama işlemlerini yapabiliyor.",
      date: "2025-10-03",
      teacher: {
        name: "Ahmet Yılmaz",
        branch: "Matematik",
        avatar: "https://randomuser.me/api/portraits/men/1.jpg",
      },
      grade: 88,
      type: "academic",
      status: "completed",
    },
    {
      id: "3",
      title: "Sosyal Beceriler Raporu",
      content:
        "Arkadaşlarıyla iletişim kurma konusunda gelişme gösteriyor. Paylaşım yapma ve sıra bekleme konularında iyileşme var.",
      date: "2025-10-01",
      teacher: {
        name: "Fatma Demir",
        branch: "Sosyal Gelişim",
        avatar: "https://randomuser.me/api/portraits/women/2.jpg",
      },
      grade: 92,
      type: "social",
      status: "completed",
    },
    {
      id: "4",
      title: "Fiziksel Gelişim Takibi",
      content:
        "Koşma, zıplama ve denge becerilerinde yaşına uygun gelişim gösteriyor. Spor etkinliklerine aktif katılım sağlıyor.",
      date: "2025-09-28",
      teacher: {
        name: "Mehmet Kaya",
        branch: "Beden Eğitimi",
        avatar: "https://randomuser.me/api/portraits/men/2.jpg",
      },
      grade: 90,
      type: "physical",
      status: "completed",
    },
    {
      id: "5",
      title: "Dil Gelişimi Değerlendirmesi",
      content:
        "Kelime dağarcığı genişliyor ve cümle kurma becerileri gelişiyor. Hikaye anlatma etkinliklerinde aktif rol alıyor.",
      date: "2025-09-25",
      teacher: {
        name: "Ayşe Özkan",
        branch: "Türkçe",
        avatar: "https://randomuser.me/api/portraits/women/3.jpg",
      },
      grade: 87,
      type: "language",
      status: "completed",
    },
  ];

  const filterOptions = [
    { key: "all", label: "Tümü", count: dummyReports.length },
    {
      key: "development",
      label: "Gelişim",
      count: dummyReports.filter((r) => r.type === "development").length,
    },
    {
      key: "academic",
      label: "Akademik",
      count: dummyReports.filter((r) => r.type === "academic").length,
    },
    {
      key: "social",
      label: "Sosyal",
      count: dummyReports.filter((r) => r.type === "social").length,
    },
  ];

  const filteredReports =
    selectedFilter === "all"
      ? dummyReports
      : dummyReports.filter((report) => report.type === selectedFilter);

  const getGradeColor = (grade: number) => {
    if (grade >= 90) return theme.colors.success[500];
    if (grade >= 80) return theme.colors.primary[500];
    if (grade >= 70) return theme.colors.warning[500];
    return theme.colors.error[500];
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "development":
        return "trending-up";
      case "academic":
        return "school";
      case "social":
        return "group";
      case "physical":
        return "fitness-center";
      case "language":
        return "translate";
      default:
        return "description";
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "development":
        return theme.colors.primary[500];
      case "academic":
        return theme.colors.secondary[500];
      case "social":
        return theme.colors.accent[500];
      case "physical":
        return theme.colors.success[500];
      case "language":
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

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Raporlar</Text>
          <Text style={styles.headerSubtitle}>
            Öğretmenlerin {user.ogrenciAdi || "öğrenciniz"} hakkındaki
            değerlendirmeleri
          </Text>
        </View>

        {/* Filter Tabs */}
        <View style={styles.section}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filterContainer}
          >
            {filterOptions.map((option) => (
              <TouchableOpacity
                key={option.key}
                onPress={() => setSelectedFilter(option.key)}
                activeOpacity={0.7}
                style={[
                  styles.filterButton,
                  selectedFilter === option.key && styles.filterButtonActive,
                ]}
              >
                <Text
                  style={[
                    styles.filterButtonText,
                    selectedFilter === option.key &&
                      styles.filterButtonTextActive,
                  ]}
                >
                  {option.label}
                </Text>
                <Badge
                  variant="primary"
                  size="sm"
                  style={[
                    styles.filterBadge,
                    selectedFilter === option.key && styles.filterBadgeActive,
                  ]}
                >
                  {option.count}
                </Badge>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Reports List */}
        <View style={styles.section}>
          {filteredReports.length === 0 ? (
            <Card variant="outlined" style={styles.emptyCard}>
              <Text style={styles.emptyIcon}>📭</Text>
              <Text style={styles.emptyText}>
                Bu kategoride rapor bulunmuyor
              </Text>
            </Card>
          ) : (
            filteredReports.map((report) => (
              <TouchableOpacity
                key={report.id}
                onPress={() => onNavigateToReports()}
                activeOpacity={0.7}
              >
                <Card variant="elevated" style={styles.reportCard}>
                  <View style={styles.reportHeader}>
                    <View style={styles.reportHeaderLeft}>
                      <View style={styles.reportTypeContainer}>
                        <MaterialIcons
                          name={getTypeIcon(report.type) as any}
                          size={16}
                          color={getTypeColor(report.type)}
                        />
                        <Text
                          style={[
                            styles.reportType,
                            { color: getTypeColor(report.type) },
                          ]}
                        >
                          {report.teacher.branch}
                        </Text>
                      </View>
                      <Text style={styles.reportTitle}>{report.title}</Text>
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
                      <Text style={styles.reportDate}>
                        {formatDate(report.date)}
                      </Text>
                    </View>
                  </View>

                  <View style={styles.reportContent}>
                    <Text style={styles.reportContentText} numberOfLines={3}>
                      {report.content}
                    </Text>
                  </View>

                  <View style={styles.reportFooter}>
                    <View style={styles.teacherInfo}>
                      <Avatar
                        source={{ uri: report.teacher.avatar }}
                        name={report.teacher.name}
                        size={32}
                      />
                      <View style={styles.teacherDetails}>
                        <Text style={styles.teacherName}>
                          {report.teacher.name}
                        </Text>
                        <Text style={styles.teacherBranch}>
                          {report.teacher.branch}
                        </Text>
                      </View>
                    </View>
                    <TouchableOpacity
                      onPress={() => onNavigateToReports()}
                      activeOpacity={0.7}
                      style={styles.viewButton}
                    >
                      <MaterialIcons
                        name="arrow-forward"
                        size={16}
                        color={theme.colors.primary[500]}
                      />
                    </TouchableOpacity>
                  </View>
                </Card>
              </TouchableOpacity>
            ))
          )}
        </View>

        {/* Summary Card */}
        <View style={styles.section}>
          <Card
            variant="filled"
            style={[
              styles.summaryCard,
              { backgroundColor: theme.colors.primary[50] },
            ]}
          >
            <View style={styles.summaryHeader}>
              <MaterialIcons
                name="analytics"
                size={24}
                color={theme.colors.primary[500]}
              />
              <Text style={styles.summaryTitle}>Rapor Özeti</Text>
            </View>
            <View style={styles.summaryStats}>
              <View style={styles.summaryStat}>
                <Text style={styles.summaryStatValue}>
                  {dummyReports.length}
                </Text>
                <Text style={styles.summaryStatLabel}>Toplam Rapor</Text>
              </View>
              <View style={styles.summaryStat}>
                <Text style={styles.summaryStatValue}>
                  {Math.round(
                    dummyReports.reduce((acc, r) => acc + r.grade, 0) /
                      dummyReports.length
                  )}
                </Text>
                <Text style={styles.summaryStatLabel}>Ortalama Not</Text>
              </View>
              <View style={styles.summaryStat}>
                <Text style={styles.summaryStatValue}>
                  {dummyReports.filter((r) => r.grade >= 90).length}
                </Text>
                <Text style={styles.summaryStatLabel}>Yüksek Not</Text>
              </View>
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
  filterContainer: {
    paddingRight: theme.spacing[6],
  },
  filterButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: theme.spacing[4],
    paddingVertical: theme.spacing[2],
    marginRight: theme.spacing[2],
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.background.light,
    borderWidth: 1,
    borderColor: theme.colors.border.light,
  },
  filterButtonActive: {
    backgroundColor: theme.colors.primary[500],
    borderColor: theme.colors.primary[500],
  },
  filterButtonText: {
    ...theme.typography.styles.bodySmall,
    color: theme.colors.text.secondary,
    marginRight: theme.spacing[1],
  },
  filterButtonTextActive: {
    color: theme.colors.text.inverse,
  },
  filterBadge: {
    backgroundColor: theme.colors.text.tertiary,
  },
  filterBadgeActive: {
    backgroundColor: theme.colors.text.inverse,
  },
  emptyCard: {
    alignItems: "center",
    paddingVertical: theme.spacing[8],
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: theme.spacing[2],
  },
  emptyText: {
    ...theme.typography.styles.body,
    color: theme.colors.text.tertiary,
  },
  reportCard: {
    marginBottom: theme.spacing[4],
    padding: theme.spacing[4],
  },
  reportHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: theme.spacing[3],
  },
  reportHeaderLeft: {
    flex: 1,
    marginRight: theme.spacing[2],
  },
  reportTypeContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: theme.spacing[1],
  },
  reportType: {
    ...theme.typography.styles.caption,
    fontWeight: theme.typography.weights.semibold,
    marginLeft: theme.spacing[1],
  },
  reportTitle: {
    ...theme.typography.styles.h4,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[1],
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
    marginBottom: theme.spacing[3],
  },
  reportContentText: {
    ...theme.typography.styles.body,
    color: theme.colors.text.secondary,
    lineHeight: 20,
  },
  reportFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: theme.spacing[3],
    borderTopWidth: 1,
    borderTopColor: theme.colors.border.light,
  },
  teacherInfo: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  teacherDetails: {
    marginLeft: theme.spacing[2],
  },
  teacherName: {
    ...theme.typography.styles.bodySmall,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.text.primary,
  },
  teacherBranch: {
    ...theme.typography.styles.caption,
    color: theme.colors.text.tertiary,
  },
  viewButton: {
    padding: theme.spacing[2],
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
    color: theme.colors.primary[700],
    marginBottom: theme.spacing[1],
  },
  summaryStatLabel: {
    ...theme.typography.styles.caption,
    color: theme.colors.text.secondary,
  },
});
