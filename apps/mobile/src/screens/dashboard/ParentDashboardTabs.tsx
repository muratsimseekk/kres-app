import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { theme } from "../../theme";
import { Avatar } from "../../components/ui";

// Tab Screens
import GeneralInfoScreen from "./tabs/GeneralInfoScreen";
import ClassTab from "./tabs/ClassTab";
import ReportsTab from "./tabs/ReportsTab";
import AttendanceTab from "./tabs/AttendanceTab";
import ExamsTab from "./tabs/ExamsTab";
import AnnouncementsTab from "./tabs/AnnouncementsTab";

interface ParentDashboardTabsProps {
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

export const ParentDashboardTabs: React.FC<ParentDashboardTabsProps> = ({
  user,
  students,
  recentNotes,
  onNavigateToMessages,
  onNavigateToReports,
  onNavigateToCalendar,
  onNavigateToSettings,
  onSelectStudent,
  onViewAllNotes,
}) => {
  const [activeTab, setActiveTab] = useState<string>("GeneralInfo");

  const commonProps = {
    user,
    students,
    recentNotes,
    onNavigateToMessages,
    onNavigateToReports,
    onNavigateToCalendar,
    onNavigateToSettings,
    onSelectStudent,
    onViewAllNotes,
  };

  const tabs = [
    { key: "GeneralInfo", title: "Genel Bilgiler", icon: "home" },
    { key: "Class", title: "Sınıf", icon: "school" },
    { key: "Reports", title: "Raporlar", icon: "assessment" },
    { key: "Attendance", title: "Devamsızlık", icon: "event" },
    { key: "Exams", title: "Sınavlar", icon: "help-outline" },
    { key: "Announcements", title: "Duyurular", icon: "notifications" },
  ];

  const renderActiveScreen = () => {
    switch (activeTab) {
      case "GeneralInfo":
        return <GeneralInfoScreen {...commonProps} />;
      case "Class":
        return <ClassTab {...commonProps} />;
      case "Reports":
        return <ReportsTab {...commonProps} />;
      case "Attendance":
        return <AttendanceTab {...commonProps} />;
      case "Exams":
        return <ExamsTab {...commonProps} />;
      case "Announcements":
        return <AnnouncementsTab {...commonProps} />;
      default:
        return <GeneralInfoScreen {...commonProps} />;
    }
  };

  return (
    <View style={styles.container}>
      {/* Student Info Header */}
      <View style={styles.header}>
        <View style={styles.studentInfoContainer}>
          <Avatar
            source={{ uri: "https://randomuser.me/api/portraits/kids/1.jpg" }}
            name={user.ogrenciAdi || user.name}
            size={80}
          />
          <View style={styles.studentTextInfo}>
            <Text style={styles.studentName}>
              {user.ogrenciAdi || user.name}
            </Text>
            <Text style={styles.studentClass}>{user.sinifAdi}</Text>
          </View>
        </View>
      </View>

      {/* Tab Navigation */}
      <View style={styles.tabNavigation}>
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
            <MaterialIcons
              name={tab.icon as any}
              size={20}
              color={
                activeTab === tab.key
                  ? theme.colors.primary[500]
                  : theme.colors.text.tertiary
              }
            />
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
      </View>

      {/* Tab Content */}
      <View style={styles.tabContent}>{renderActiveScreen()}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background.light,
  },
  header: {
    padding: theme.spacing[4],
    backgroundColor: theme.colors.primary[500],
    alignItems: "center",
  },
  studentInfoContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  studentTextInfo: {
    marginLeft: theme.spacing[3],
  },
  studentName: {
    ...theme.typography.styles.h3,
    color: theme.colors.text.inverse,
    marginBottom: theme.spacing[1],
  },
  studentClass: {
    ...theme.typography.styles.body,
    color: theme.colors.text.inverse,
    opacity: 0.8,
  },
  tabNavigation: {
    flexDirection: "row",
    backgroundColor: theme.colors.background.light,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border.light,
    paddingVertical: theme.spacing[2],
    paddingHorizontal: theme.spacing[2],
  },
  tabButton: {
    flex: 1,
    alignItems: "center",
    paddingVertical: theme.spacing[2],
    paddingHorizontal: theme.spacing[1],
  },
  tabButtonActive: {
    backgroundColor: theme.colors.primary[50],
    borderRadius: theme.borderRadius.md,
  },
  tabButtonText: {
    ...theme.typography.styles.caption,
    color: theme.colors.text.tertiary,
    marginTop: theme.spacing[1],
    textAlign: "center",
    fontSize: 10,
  },
  tabButtonTextActive: {
    color: theme.colors.primary[500],
    fontWeight: theme.typography.weights.semibold,
  },
  tabContent: {
    flex: 1,
  },
});

export default ParentDashboardTabs;
