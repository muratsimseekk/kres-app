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

interface ClassTabProps {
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

export default function ClassTab({
  user,
  students,
  recentNotes,
  onNavigateToMessages,
  onNavigateToReports,
  onNavigateToCalendar,
  onNavigateToSettings,
  onSelectStudent,
  onViewAllNotes,
}: ClassTabProps) {
  const [selectedTeacher, setSelectedTeacher] = useState<any>(null);

  // Dummy class data
  const dummyClassData = {
    className: "Papatya Sınıfı A",
    capacity: 20,
    currentStudents: 18,
    averageGrades: [
      {
        subject: "Matematik",
        average: 85,
        studentGrade: 88,
        position: "üstünde",
      },
      { subject: "Türkçe", average: 82, studentGrade: 85, position: "üstünde" },
      { subject: "Resim", average: 90, studentGrade: 95, position: "üstünde" },
      {
        subject: "Beden Eğitimi",
        average: 88,
        studentGrade: 90,
        position: "üstünde",
      },
      {
        subject: "Sosyal Gelişim",
        average: 87,
        studentGrade: 92,
        position: "üstünde",
      },
    ],
    teachers: [
      {
        id: "1",
        name: "Merve Aksoy",
        branch: "Resim",
        email: "merve.aksoy@okul.com",
        phone: "0555 123 4567",
        avatar: "https://randomuser.me/api/portraits/women/1.jpg",
        subjects: ["Resim", "Sanat", "Yaratıcılık"],
        experience: "8 yıl",
        education: "Güzel Sanatlar Fakültesi",
      },
      {
        id: "2",
        name: "Ahmet Yılmaz",
        branch: "Matematik",
        email: "ahmet.yilmaz@okul.com",
        phone: "0555 234 5678",
        avatar: "https://randomuser.me/api/portraits/men/1.jpg",
        subjects: ["Matematik", "Sayılar", "Geometri"],
        experience: "12 yıl",
        education: "Matematik Öğretmenliği",
      },
      {
        id: "3",
        name: "Fatma Demir",
        branch: "Sosyal Gelişim",
        email: "fatma.demir@okul.com",
        phone: "0555 345 6789",
        avatar: "https://randomuser.me/api/portraits/women/2.jpg",
        subjects: ["Sosyal Beceriler", "İletişim", "Paylaşım"],
        experience: "6 yıl",
        education: "Çocuk Gelişimi",
      },
      {
        id: "4",
        name: "Mehmet Kaya",
        branch: "Beden Eğitimi",
        email: "mehmet.kaya@okul.com",
        phone: "0555 456 7890",
        avatar: "https://randomuser.me/api/portraits/men/2.jpg",
        subjects: ["Beden Eğitimi", "Spor", "Koordinasyon"],
        experience: "10 yıl",
        education: "Beden Eğitimi Öğretmenliği",
      },
    ],
  };

  const getPositionColor = (position: string) => {
    switch (position) {
      case "üstünde":
        return theme.colors.success[500];
      case "ortalama":
        return theme.colors.primary[500];
      case "altında":
        return theme.colors.warning[500];
      default:
        return theme.colors.text.tertiary;
    }
  };

  const getPositionIcon = (position: string) => {
    switch (position) {
      case "üstünde":
        return "trending-up";
      case "ortalama":
        return "trending-flat";
      case "altında":
        return "trending-down";
      default:
        return "help";
    }
  };

  if (selectedTeacher) {
    return (
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Teacher Detail Header */}
        <View style={styles.teacherDetailHeader}>
          <TouchableOpacity
            onPress={() => setSelectedTeacher(null)}
            style={styles.backButton}
          >
            <MaterialIcons
              name="arrow-back"
              size={24}
              color={theme.colors.text.primary}
            />
          </TouchableOpacity>
          <Text style={styles.teacherDetailTitle}>Öğretmen Detayları</Text>
        </View>

        {/* Teacher Info Card */}
        <View style={styles.section}>
          <Card variant="elevated" style={styles.teacherDetailCard}>
            <View style={styles.teacherDetailInfo}>
              <Avatar
                source={{ uri: selectedTeacher.avatar }}
                name={selectedTeacher.name}
                size={80}
                style={styles.teacherDetailAvatar}
              />
              <View style={styles.teacherDetailText}>
                <Text style={styles.teacherDetailName}>
                  {selectedTeacher.name}
                </Text>
                <Text style={styles.teacherDetailBranch}>
                  {selectedTeacher.branch}
                </Text>
                <Text style={styles.teacherDetailExperience}>
                  {selectedTeacher.experience} deneyim
                </Text>
              </View>
            </View>

            <View style={styles.teacherDetailSections}>
              <View style={styles.teacherDetailSection}>
                <Text style={styles.teacherDetailSectionTitle}>Eğitim</Text>
                <Text style={styles.teacherDetailSectionText}>
                  {selectedTeacher.education}
                </Text>
              </View>

              <View style={styles.teacherDetailSection}>
                <Text style={styles.teacherDetailSectionTitle}>Dersler</Text>
                <View style={styles.subjectsContainer}>
                  {selectedTeacher.subjects.map(
                    (subject: string, index: number) => (
                      <Badge
                        key={index}
                        variant="primary"
                        size="sm"
                        style={styles.subjectBadge}
                      >
                        {subject}
                      </Badge>
                    )
                  )}
                </View>
              </View>

              <View style={styles.teacherDetailSection}>
                <Text style={styles.teacherDetailSectionTitle}>İletişim</Text>
                <View style={styles.contactInfo}>
                  <View style={styles.contactItem}>
                    <MaterialIcons
                      name="email"
                      size={16}
                      color={theme.colors.primary[500]}
                    />
                    <Text style={styles.contactText}>
                      {selectedTeacher.email}
                    </Text>
                  </View>
                  <View style={styles.contactItem}>
                    <MaterialIcons
                      name="phone"
                      size={16}
                      color={theme.colors.primary[500]}
                    />
                    <Text style={styles.contactText}>
                      {selectedTeacher.phone}
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          </Card>
        </View>
      </ScrollView>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      {/* Class Info */}
      <View style={styles.section}>
        <Card variant="elevated" style={styles.classInfoCard}>
          <View style={styles.classInfoHeader}>
            <MaterialIcons
              name="school"
              size={24}
              color={theme.colors.primary[500]}
            />
            <Text style={styles.classInfoTitle}>Sınıf Bilgileri</Text>
          </View>
          <View style={styles.classInfoContent}>
            <Text style={styles.className}>{dummyClassData.className}</Text>
            <Text style={styles.classCapacity}>
              {dummyClassData.currentStudents} / {dummyClassData.capacity}{" "}
              öğrenci
            </Text>
          </View>
        </Card>
      </View>

      {/* Average Grades */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Ders Ortalamaları</Text>
        {dummyClassData.averageGrades.map((grade, index) => (
          <Card key={index} variant="outlined" style={styles.gradeCard}>
            <View style={styles.gradeHeader}>
              <Text style={styles.gradeSubject}>{grade.subject}</Text>
              <View style={styles.gradeComparison}>
                <Text style={styles.gradeText}>
                  Sınıf: {grade.average} | Senin: {grade.studentGrade}
                </Text>
                <View style={styles.gradePosition}>
                  <MaterialIcons
                    name={getPositionIcon(grade.position) as any}
                    size={16}
                    color={getPositionColor(grade.position)}
                  />
                  <Text
                    style={[
                      styles.gradePositionText,
                      { color: getPositionColor(grade.position) },
                    ]}
                  >
                    Sınıf ortalamasının {grade.position}
                  </Text>
                </View>
              </View>
            </View>
          </Card>
        ))}
      </View>

      {/* Teachers */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Eğitimciler</Text>
        {dummyClassData.teachers.map((teacher) => (
          <TouchableOpacity
            key={teacher.id}
            onPress={() => setSelectedTeacher(teacher)}
            activeOpacity={0.7}
          >
            <Card variant="elevated" style={styles.teacherCard}>
              <View style={styles.teacherInfo}>
                <Avatar
                  source={{ uri: teacher.avatar }}
                  name={teacher.name}
                  size={50}
                />
                <View style={styles.teacherDetails}>
                  <Text style={styles.teacherName}>{teacher.name}</Text>
                  <Text style={styles.teacherBranch}>{teacher.branch}</Text>
                  <Text style={styles.teacherExperience}>
                    {teacher.experience} deneyim
                  </Text>
                </View>
                <MaterialIcons
                  name="chevron-right"
                  size={24}
                  color={theme.colors.text.tertiary}
                />
              </View>
            </Card>
          </TouchableOpacity>
        ))}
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
  classInfoCard: {
    padding: theme.spacing[4],
  },
  classInfoHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: theme.spacing[3],
  },
  classInfoTitle: {
    ...theme.typography.styles.h4,
    color: theme.colors.primary[700],
    marginLeft: theme.spacing[2],
  },
  classInfoContent: {
    alignItems: "center",
  },
  className: {
    ...theme.typography.styles.h3,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[1],
  },
  classCapacity: {
    ...theme.typography.styles.body,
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
  },
  gradeSubject: {
    ...theme.typography.styles.bodyLarge,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.text.primary,
  },
  gradeComparison: {
    alignItems: "flex-end",
  },
  gradeText: {
    ...theme.typography.styles.bodySmall,
    color: theme.colors.text.secondary,
    marginBottom: theme.spacing[1],
  },
  gradePosition: {
    flexDirection: "row",
    alignItems: "center",
  },
  gradePositionText: {
    ...theme.typography.styles.caption,
    marginLeft: theme.spacing[1],
    fontWeight: theme.typography.weights.semibold,
  },
  teacherCard: {
    marginBottom: theme.spacing[3],
    padding: theme.spacing[4],
  },
  teacherInfo: {
    flexDirection: "row",
    alignItems: "center",
  },
  teacherDetails: {
    flex: 1,
    marginLeft: theme.spacing[3],
  },
  teacherName: {
    ...theme.typography.styles.bodyLarge,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[1],
  },
  teacherBranch: {
    ...theme.typography.styles.body,
    color: theme.colors.text.secondary,
    marginBottom: theme.spacing[1],
  },
  teacherExperience: {
    ...theme.typography.styles.caption,
    color: theme.colors.text.tertiary,
  },
  teacherDetailHeader: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: theme.spacing[6],
    paddingVertical: theme.spacing[4],
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border.light,
  },
  backButton: {
    marginRight: theme.spacing[3],
  },
  teacherDetailTitle: {
    ...theme.typography.styles.h4,
    color: theme.colors.text.primary,
  },
  teacherDetailCard: {
    padding: theme.spacing[4],
  },
  teacherDetailInfo: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: theme.spacing[4],
  },
  teacherDetailAvatar: {
    marginRight: theme.spacing[4],
  },
  teacherDetailText: {
    flex: 1,
  },
  teacherDetailName: {
    ...theme.typography.styles.h3,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[1],
  },
  teacherDetailBranch: {
    ...theme.typography.styles.bodyLarge,
    color: theme.colors.text.secondary,
    marginBottom: theme.spacing[1],
  },
  teacherDetailExperience: {
    ...theme.typography.styles.body,
    color: theme.colors.text.tertiary,
  },
  teacherDetailSections: {
    marginTop: theme.spacing[4],
  },
  teacherDetailSection: {
    marginBottom: theme.spacing[4],
  },
  teacherDetailSectionTitle: {
    ...theme.typography.styles.bodyLarge,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[2],
  },
  teacherDetailSectionText: {
    ...theme.typography.styles.body,
    color: theme.colors.text.secondary,
  },
  subjectsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: theme.spacing[2],
  },
  subjectBadge: {
    marginRight: theme.spacing[2],
    marginBottom: theme.spacing[1],
  },
  contactInfo: {
    marginTop: theme.spacing[2],
  },
  contactItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: theme.spacing[2],
  },
  contactText: {
    ...theme.typography.styles.body,
    color: theme.colors.text.secondary,
    marginLeft: theme.spacing[2],
  },
});
