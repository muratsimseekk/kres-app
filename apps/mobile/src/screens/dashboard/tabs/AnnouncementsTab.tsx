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

interface AnnouncementsTabProps {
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

export default function AnnouncementsTab({
  user,
  students,
  recentNotes,
  onNavigateToMessages,
  onNavigateToReports,
  onNavigateToCalendar,
  onNavigateToSettings,
  onSelectStudent,
  onViewAllNotes,
}: AnnouncementsTabProps) {
  const [selectedFilter, setSelectedFilter] = useState<string>("all");

  // Dummy announcements data
  const dummyAnnouncements = [
    {
      id: "1",
      title: "Okul Gezisi Duyurusu",
      content:
        "Bu hafta sonu Hayvanat Bahçesi gezisi düzenlenecektir. Gezi için izin formlarını doldurmayı unutmayın. Gezi saat 09:00'da başlayacak ve 15:00'da sona erecektir.",
      author: {
        name: "Müdür Ayşe Yılmaz",
        role: "Okul Müdürü",
        avatar: "https://randomuser.me/api/portraits/women/4.jpg",
      },
      date: "2025-10-06",
      priority: "high",
      category: "gezi",
      attachments: ["Gezi İzin Formu.pdf"],
      read: false,
    },
    {
      id: "2",
      title: "Veliler Günü Etkinliği",
      content:
        "15 Ekim'de Veliler Günü etkinliği düzenlenecektir. Tüm velilerimiz davetlidir. Etkinlik saat 14:00'da başlayacak ve çocuklarınızla birlikte keyifli vakit geçireceksiniz.",
      author: {
        name: "Öğretmen Merve Aksoy",
        role: "Sınıf Öğretmeni",
        avatar: "https://randomuser.me/api/portraits/women/1.jpg",
      },
      date: "2025-10-04",
      priority: "medium",
      category: "etkinlik",
      attachments: [],
      read: true,
    },
    {
      id: "3",
      title: "Hafta Sonu Ödevi",
      content:
        "Bu hafta sonu çocuklarınızla birlikte doğa yürüyüşü yapmanızı ve fotoğraflarını paylaşmanızı rica ediyoruz. Bu etkinlik çocukların doğa sevgisini artıracak.",
      author: {
        name: "Öğretmen Ahmet Yılmaz",
        role: "Doğa Bilimleri",
        avatar: "https://randomuser.me/api/portraits/men/1.jpg",
      },
      date: "2025-10-02",
      priority: "low",
      category: "ödev",
      attachments: [],
      read: true,
    },
    {
      id: "4",
      title: "Kış Dönemi Kıyafet Değişikliği",
      content:
        "Hava sıcaklıklarının düşmesi nedeniyle çocuklarınızın kış kıyafetleri ile okula gelmelerini rica ediyoruz. Mont, bere ve eldiven getirmeyi unutmayın.",
      author: {
        name: "Öğretmen Fatma Demir",
        role: "Sosyal Gelişim",
        avatar: "https://randomuser.me/api/portraits/women/2.jpg",
      },
      date: "2025-10-01",
      priority: "medium",
      category: "genel",
      attachments: [],
      read: false,
    },
    {
      id: "5",
      title: "Beslenme Saati Değişikliği",
      content:
        "Beslenme saatimiz 10:30'dan 10:45'e alınmıştır. Lütfen çocuklarınızın beslenme çantalarını buna göre hazırlayın.",
      author: {
        name: "Öğretmen Mehmet Kaya",
        role: "Beden Eğitimi",
        avatar: "https://randomuser.me/api/portraits/men/2.jpg",
      },
      date: "2025-09-30",
      priority: "low",
      category: "genel",
      attachments: [],
      read: true,
    },
  ];

  const filterOptions = [
    { key: "all", label: "Tümü", count: dummyAnnouncements.length },
    {
      key: "unread",
      label: "Okunmamış",
      count: dummyAnnouncements.filter((a) => !a.read).length,
    },
    {
      key: "high",
      label: "Yüksek Öncelik",
      count: dummyAnnouncements.filter((a) => a.priority === "high").length,
    },
    {
      key: "gezi",
      label: "Gezi",
      count: dummyAnnouncements.filter((a) => a.category === "gezi").length,
    },
  ];

  const filteredAnnouncements =
    selectedFilter === "all"
      ? dummyAnnouncements
      : dummyAnnouncements.filter((announcement) => {
          switch (selectedFilter) {
            case "unread":
              return !announcement.read;
            case "high":
              return announcement.priority === "high";
            case "gezi":
              return announcement.category === "gezi";
            default:
              return true;
          }
        });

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

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "gezi":
        return "place";
      case "etkinlik":
        return "event";
      case "ödev":
        return "assignment";
      case "genel":
        return "campaign";
      default:
        return "info";
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "gezi":
        return theme.colors.primary[500];
      case "etkinlik":
        return theme.colors.accent[500];
      case "ödev":
        return theme.colors.secondary[500];
      case "genel":
        return theme.colors.text.tertiary;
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

  const getRelativeTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = now.getTime() - date.getTime();
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return "Bugün";
    if (diffDays === 1) return "Dün";
    if (diffDays < 7) return `${diffDays} gün önce`;
    return formatDate(dateString);
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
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

      {/* Announcements List */}
      <View style={styles.section}>
        {filteredAnnouncements.length === 0 ? (
          <Card variant="outlined" style={styles.emptyCard}>
            <Text style={styles.emptyIcon}>📭</Text>
            <Text style={styles.emptyText}>
              Bu kategoride duyuru bulunmuyor
            </Text>
          </Card>
        ) : (
          filteredAnnouncements.map((announcement) => (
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

              <View style={styles.announcementContent}>
                <View style={styles.announcementTitleRow}>
                  <Text style={styles.announcementTitle}>
                    {announcement.title}
                  </Text>
                  {!announcement.read && <View style={styles.unreadDot} />}
                </View>
                <Text style={styles.announcementContentText}>
                  {announcement.content}
                </Text>
              </View>

              <View style={styles.announcementFooter}>
                <View style={styles.announcementMeta}>
                  <View style={styles.announcementCategory}>
                    <MaterialIcons
                      name={getCategoryIcon(announcement.category) as any}
                      size={14}
                      color={getCategoryColor(announcement.category)}
                    />
                    <Text
                      style={[
                        styles.announcementCategoryText,
                        { color: getCategoryColor(announcement.category) },
                      ]}
                    >
                      {announcement.category}
                    </Text>
                  </View>
                  <Text style={styles.announcementDate}>
                    {getRelativeTime(announcement.date)}
                  </Text>
                </View>
                {announcement.attachments.length > 0 && (
                  <View style={styles.attachmentsContainer}>
                    <MaterialIcons
                      name="attach-file"
                      size={16}
                      color={theme.colors.text.tertiary}
                    />
                    <Text style={styles.attachmentsText}>
                      {announcement.attachments.length} ek dosya
                    </Text>
                  </View>
                )}
              </View>
            </Card>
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
              name="campaign"
              size={24}
              color={theme.colors.primary[500]}
            />
            <Text style={styles.summaryTitle}>Duyuru Özeti</Text>
          </View>
          <View style={styles.summaryStats}>
            <View style={styles.summaryStat}>
              <Text style={styles.summaryStatValue}>
                {dummyAnnouncements.filter((a) => !a.read).length}
              </Text>
              <Text style={styles.summaryStatLabel}>Okunmamış</Text>
            </View>
            <View style={styles.summaryStat}>
              <Text style={styles.summaryStatValue}>
                {dummyAnnouncements.filter((a) => a.priority === "high").length}
              </Text>
              <Text style={styles.summaryStatLabel}>Yüksek Öncelik</Text>
            </View>
            <View style={styles.summaryStat}>
              <Text style={styles.summaryStatValue}>
                {dummyAnnouncements.filter((a) => a.category === "gezi").length}
              </Text>
              <Text style={styles.summaryStatLabel}>Gezi</Text>
            </View>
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
  announcementCard: {
    marginBottom: theme.spacing[4],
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
  announcementContent: {
    marginBottom: theme.spacing[3],
  },
  announcementTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: theme.spacing[2],
  },
  announcementTitle: {
    ...theme.typography.styles.h4,
    color: theme.colors.text.primary,
    flex: 1,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: theme.colors.primary[500],
    marginLeft: theme.spacing[2],
  },
  announcementContentText: {
    ...theme.typography.styles.body,
    color: theme.colors.text.secondary,
    lineHeight: 20,
  },
  announcementFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: theme.spacing[3],
    borderTopWidth: 1,
    borderTopColor: theme.colors.border.light,
  },
  announcementMeta: {
    flexDirection: "row",
    alignItems: "center",
  },
  announcementCategory: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: theme.spacing[3],
  },
  announcementCategoryText: {
    ...theme.typography.styles.caption,
    marginLeft: theme.spacing[1],
    fontWeight: theme.typography.weights.semibold,
  },
  announcementDate: {
    ...theme.typography.styles.caption,
    color: theme.colors.text.tertiary,
  },
  attachmentsContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  attachmentsText: {
    ...theme.typography.styles.caption,
    color: theme.colors.text.tertiary,
    marginLeft: theme.spacing[1],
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
