import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Image,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialIcons } from "@expo/vector-icons";
import { theme } from "../../theme";
import { Card, Avatar, Badge } from "../../components/ui";

// Tab Components
import GeneralTab from "./tabs/GeneralTab";
import ClassTab from "./tabs/ClassTab";
import ReportsTab from "./tabs/ReportsTab";
import AttendanceTab from "./tabs/AttendanceTab";
import ExamsTab from "./tabs/ExamsTab";
import AnnouncementsTab from "./tabs/AnnouncementsTab";

const { width } = Dimensions.get("window");

interface Student {
  id: string;
  name: string;
  class: string;
  avatar?: string;
  attendance: number;
  behavior: "excellent" | "good" | "needs-attention";
}

interface Note {
  id: string;
  title: string;
  content: string;
  date: string;
  type: "note" | "announcement" | "warning";
  teacher: string;
}

interface ParentDashboardProps {
  user: {
    name: string;
    avatar?: string;
    ogrenciAdi?: string;
    sinifAdi?: string;
  };
  students: Student[];
  recentNotes: Note[];
  onNavigateToMessages: () => void;
  onNavigateToReports: () => void;
  onNavigateToCalendar: () => void;
  onNavigateToSettings: () => void;
  onSelectStudent: (studentId: string) => void;
  onViewAllNotes: () => void;
}

const tabs = [
  { key: "general", title: "Genel Bilgiler", icon: "home" },
  { key: "class", title: "Sınıf", icon: "school" },
  { key: "reports", title: "Raporlar", icon: "assessment" },
  { key: "attendance", title: "Devamsızlık", icon: "event" },
  { key: "exams", title: "Sınavlar", icon: "help-outline" },
  { key: "announcements", title: "Duyurular", icon: "campaign" },
];

export const ParentDashboard: React.FC<ParentDashboardProps> = (props) => {
  const [activeTab, setActiveTab] = useState<string>("general");

  const renderActiveTab = () => {
    switch (activeTab) {
      case "general":
        return <GeneralTab {...props} />;
      case "class":
        return <ClassTab {...props} />;
      case "reports":
        return <ReportsTab {...props} />;
      case "attendance":
        return <AttendanceTab {...props} />;
      case "exams":
        return <ExamsTab {...props} />;
      case "announcements":
        return <AnnouncementsTab {...props} />;
      default:
        return <GeneralTab {...props} />;
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      {/* Student Header */}
      <LinearGradient
        colors={[theme.colors.primary[500], theme.colors.primary[700]]}
        style={styles.header}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.studentInfo}>
          <Avatar
            source={{ uri: "https://randomuser.me/api/portraits/kids/1.jpg" }}
            name={props.user.ogrenciAdi || "Öğrenci"}
            size={80}
            style={styles.studentAvatar}
          />
          <View style={styles.studentDetails}>
            <Text style={styles.studentName}>
              {props.user.ogrenciAdi || "Ali Yılmaz"}
            </Text>
            <Text style={styles.studentClass}>
              {props.user.sinifAdi || "Papatya Sınıfı A"}
            </Text>
            <Text style={styles.studentAge}>5 yaş</Text>
          </View>
        </View>
      </LinearGradient>

      {/* Top Tab Navigation */}
      <View style={styles.tabContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabScrollContent}
        >
          {tabs.map((tab) => (
            <TouchableOpacity
              key={tab.key}
              onPress={() => setActiveTab(tab.key)}
              style={[
                styles.tabButton,
                activeTab === tab.key && styles.tabButtonActive,
              ]}
              activeOpacity={0.7}
            >
              <View style={styles.tabIconContainer}>
                <MaterialIcons
                  name={tab.icon as any}
                  size={20}
                  color={
                    activeTab === tab.key
                      ? theme.colors.primary[500]
                      : theme.colors.text.tertiary
                  }
                />
              </View>
              <Text
                style={[
                  styles.tabButtonText,
                  activeTab === tab.key && styles.tabButtonTextActive,
                ]}
              >
                {tab.title}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Tab Content */}
      <View style={styles.tabContent}>{renderActiveTab()}</View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background.light,
  },
  header: {
    paddingHorizontal: theme.spacing[6],
    paddingTop: theme.spacing[4],
    paddingBottom: theme.spacing[6],
  },
  studentInfo: {
    flexDirection: "row",
    alignItems: "center",
  },
  studentAvatar: {
    marginRight: theme.spacing[4],
  },
  studentDetails: {
    flex: 1,
  },
  studentName: {
    ...theme.typography.styles.h2,
    color: theme.colors.text.inverse,
    marginBottom: theme.spacing[1],
  },
  studentClass: {
    ...theme.typography.styles.bodyLarge,
    color: "rgba(255, 255, 255, 0.9)",
    marginBottom: theme.spacing[1],
  },
  studentAge: {
    ...theme.typography.styles.body,
    color: "rgba(255, 255, 255, 0.8)",
  },
  tabContainer: {
    backgroundColor: theme.colors.background.light,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border.light,
  },
  tabScrollContent: {
    paddingHorizontal: theme.spacing[4],
  },
  tabButton: {
    alignItems: "center",
    paddingVertical: theme.spacing[3],
    paddingHorizontal: theme.spacing[4],
    marginRight: theme.spacing[2],
    borderRadius: theme.borderRadius.lg,
    minWidth: 80,
  },
  tabButtonActive: {
    backgroundColor: theme.colors.primary[50],
  },
  tabIconContainer: {
    marginBottom: theme.spacing[1],
  },
  tabButtonText: {
    ...theme.typography.styles.caption,
    color: theme.colors.text.tertiary,
    textAlign: "center",
    fontSize: 11,
    fontWeight: theme.typography.weights.medium,
  },
  tabButtonTextActive: {
    color: theme.colors.primary[500],
    fontWeight: theme.typography.weights.semibold,
  },
  tabContent: {
    flex: 1,
  },
});

export default ParentDashboard;
