import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  FlatList,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import { theme } from "../../theme";
import { Card, Avatar, Badge, Button, Input } from "../../components/ui";

interface Student {
  id: string;
  name: string;
  class: string;
  avatar?: string;
  attendance: number;
  behavior: "excellent" | "good" | "needs-attention";
  parentName: string;
  lastNote?: string;
}

interface ClassInfo {
  id: string;
  name: string;
  studentCount: number;
  capacity: number;
}

interface TeacherDashboardProps {
  user: {
    name: string;
    avatar?: string;
    title: string;
  };
  classes: ClassInfo[];
  students: Student[];
  stats: {
    totalStudents: number;
    presentToday: number;
    pendingNotes: number;
    unreadMessages: number;
  };
  onSendNote: (studentId: string) => void;
  onViewStudent: (studentId: string) => void;
  onNavigateToMessages: () => void;
  onNavigateToReports: () => void;
  onNavigateToAttendance: () => void;
  onNavigateToSettings: () => void;
  onSelectClass: (classId: string) => void;
}

export const TeacherDashboard: React.FC<TeacherDashboardProps> = ({
  user,
  classes,
  students,
  stats,
  onSendNote,
  onViewStudent,
  onNavigateToMessages,
  onNavigateToReports,
  onNavigateToAttendance,
  onNavigateToSettings,
  onSelectClass,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedClassId, setSelectedClassId] = useState<string>("all");
  const [selectedStudents, setSelectedStudents] = useState<Set<string>>(
    new Set()
  );

  const filteredStudents = students.filter((student) => {
    const matchesSearch = student.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesClass =
      selectedClassId === "all" || student.class === selectedClassId;
    return matchesSearch && matchesClass;
  });

  const toggleStudentSelection = (studentId: string) => {
    const newSelection = new Set(selectedStudents);
    if (newSelection.has(studentId)) {
      newSelection.delete(studentId);
    } else {
      newSelection.add(studentId);
    }
    setSelectedStudents(newSelection);
  };

  const selectAllStudents = () => {
    if (selectedStudents.size === filteredStudents.length) {
      setSelectedStudents(new Set());
    } else {
      setSelectedStudents(new Set(filteredStudents.map((s) => s.id)));
    }
  };

  const getBehaviorBadge = (behavior: Student["behavior"]) => {
    switch (behavior) {
      case "excellent":
        return { variant: "success" as const, label: "Mükemmel", icon: "⭐" };
      case "good":
        return { variant: "primary" as const, label: "İyi", icon: "👍" };
      case "needs-attention":
        return { variant: "warning" as const, label: "Dikkat", icon: "⚠️" };
    }
  };

  const renderStudentItem = ({ item }: { item: Student }) => {
    const isSelected = selectedStudents.has(item.id);
    const badge = getBehaviorBadge(item.behavior);

    return (
      <TouchableOpacity
        onPress={() => onViewStudent(item.id)}
        onLongPress={() => toggleStudentSelection(item.id)}
        activeOpacity={0.7}
      >
        <Card
          variant={isSelected ? "elevated" : "outlined"}
          style={[
            styles.studentListItem,
            isSelected && styles.studentListItemSelected,
          ]}
        >
          <View style={styles.studentListLeft}>
            <TouchableOpacity
              onPress={() => toggleStudentSelection(item.id)}
              style={styles.checkboxContainer}
            >
              <View
                style={[styles.checkbox, isSelected && styles.checkboxChecked]}
              >
                {isSelected && <Text style={styles.checkmark}>✓</Text>}
              </View>
            </TouchableOpacity>

            <Avatar
              source={item.avatar ? { uri: item.avatar } : undefined}
              name={item.name}
              size={48}
            />

            <View style={styles.studentListInfo}>
              <Text style={styles.studentListName}>{item.name}</Text>
              <Text style={styles.studentListClass}>
                {item.class} • {item.parentName}
              </Text>
              {item.lastNote && (
                <Text style={styles.studentListNote} numberOfLines={1}>
                  {item.lastNote}
                </Text>
              )}
            </View>
          </View>

          <View style={styles.studentListRight}>
            <Badge variant={badge.variant} size="sm">
              {badge.icon}
            </Badge>
            <Text style={styles.studentListAttendance}>{item.attendance}%</Text>
          </View>
        </Card>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      {/* Header */}
      <LinearGradient
        colors={[theme.colors.roles.teacher.main, theme.colors.secondary[700]]}
        style={styles.header}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.greeting}>Merhaba,</Text>
            <Text style={styles.userName}>{user.name}</Text>
            <Text style={styles.userTitle}>{user.title}</Text>
          </View>
          <TouchableOpacity onPress={onNavigateToSettings} activeOpacity={0.7}>
            <Avatar
              source={user.avatar ? { uri: user.avatar } : undefined}
              name={user.name}
              size={48}
            />
          </TouchableOpacity>
        </View>
      </LinearGradient>

      {/* Stats Cards */}
      <View style={styles.statsContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.statsScroll}
        >
          <Card variant="elevated" style={styles.statCard}>
            <Text style={styles.statIcon}>👥</Text>
            <Text style={styles.statValue}>{stats.totalStudents}</Text>
            <Text style={styles.statLabel}>Toplam Öğrenci</Text>
          </Card>

          <Card variant="elevated" style={styles.statCard}>
            <Text style={styles.statIcon}>✅</Text>
            <Text
              style={[styles.statValue, { color: theme.colors.success[500] }]}
            >
              {stats.presentToday}
            </Text>
            <Text style={styles.statLabel}>Bugün Gelen</Text>
          </Card>

          <Card variant="elevated" style={styles.statCard}>
            <Text style={styles.statIcon}>📝</Text>
            <Text
              style={[styles.statValue, { color: theme.colors.warning[500] }]}
            >
              {stats.pendingNotes}
            </Text>
            <Text style={styles.statLabel}>Bekleyen Not</Text>
          </Card>

          <Card variant="elevated" style={styles.statCard}>
            <Text style={styles.statIcon}>💬</Text>
            <Text
              style={[styles.statValue, { color: theme.colors.primary[500] }]}
            >
              {stats.unreadMessages}
            </Text>
            <Text style={styles.statLabel}>Okunmamış</Text>
          </Card>
        </ScrollView>
      </View>

      {/* Quick Actions */}
      <View style={styles.quickActions}>
        <View style={{ flex: 1, marginRight: theme.spacing[2] }}>
          <Button
            variant="primary"
            size="md"
            onPress={onNavigateToAttendance}
            fullWidth
          >
            📋 Yoklama
          </Button>
        </View>
        <View style={{ flex: 1, marginHorizontal: theme.spacing[1] }}>
          <Button
            variant="secondary"
            size="md"
            onPress={onNavigateToReports}
            fullWidth
          >
            📊 Raporlar
          </Button>
        </View>
        <View style={{ flex: 1, marginLeft: theme.spacing[2] }}>
          <Button
            variant="outline"
            size="md"
            onPress={onNavigateToMessages}
            fullWidth
          >
            💬 Mesajlar
          </Button>
        </View>
      </View>

      {/* Class Filter */}
      <View style={styles.classFilter}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.classFilterScroll}
        >
          <TouchableOpacity
            onPress={() => setSelectedClassId("all")}
            activeOpacity={0.7}
          >
            <Badge
              variant={selectedClassId === "all" ? "primary" : "outline"}
              size="lg"
              style={styles.classFilterBadge}
            >
              Tümü ({students.length})
            </Badge>
          </TouchableOpacity>

          {classes.map((classInfo) => (
            <TouchableOpacity
              key={classInfo.id}
              onPress={() => {
                setSelectedClassId(classInfo.id);
                onSelectClass(classInfo.id);
              }}
              activeOpacity={0.7}
            >
              <Badge
                variant={
                  selectedClassId === classInfo.id ? "primary" : "outline"
                }
                size="lg"
                style={styles.classFilterBadge}
              >
                {classInfo.name} ({classInfo.studentCount}/{classInfo.capacity})
              </Badge>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Search & Bulk Actions */}
      <View style={styles.searchSection}>
        <View style={styles.searchBar}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Öğrenci ara..."
            placeholderTextColor={theme.colors.text.tertiary}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery("")}>
              <Text style={styles.clearIcon}>✕</Text>
            </TouchableOpacity>
          )}
        </View>

        {selectedStudents.size > 0 && (
          <View style={styles.bulkActions}>
            <Text style={styles.bulkActionsText}>
              {selectedStudents.size} öğrenci seçildi
            </Text>
            <View style={styles.bulkActionsButtons}>
              <Button
                variant="primary"
                size="sm"
                onPress={() => {
                  /* Bulk send note */
                }}
                style={{ marginRight: theme.spacing[2] }}
              >
                📝 Not Gönder
              </Button>
              <Button
                variant="outline"
                size="sm"
                onPress={() => setSelectedStudents(new Set())}
              >
                İptal
              </Button>
            </View>
          </View>
        )}
      </View>

      {/* Student List */}
      <View style={styles.studentListContainer}>
        <View style={styles.studentListHeader}>
          <Text style={styles.studentListTitle}>
            Öğrenciler ({filteredStudents.length})
          </Text>
          <TouchableOpacity onPress={selectAllStudents} activeOpacity={0.7}>
            <Text style={styles.selectAllText}>
              {selectedStudents.size === filteredStudents.length
                ? "Seçimi Kaldır"
                : "Tümünü Seç"}
            </Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={filteredStudents}
          renderItem={renderStudentItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.studentList}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <Card variant="outlined" style={styles.emptyCard}>
              <Text style={styles.emptyIcon}>🔍</Text>
              <Text style={styles.emptyText}>Öğrenci bulunamadı</Text>
            </Card>
          }
        />
      </View>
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
    borderBottomLeftRadius: theme.borderRadius["2xl"],
    borderBottomRightRadius: theme.borderRadius["2xl"],
  },
  headerTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  greeting: {
    ...theme.typography.styles.body,
    color: "rgba(255, 255, 255, 0.8)",
  },
  userName: {
    ...theme.typography.styles.h2,
    color: theme.colors.text.inverse,
  },
  userTitle: {
    ...theme.typography.styles.bodySmall,
    color: "rgba(255, 255, 255, 0.9)",
  },
  statsContainer: {
    marginTop: -theme.spacing[6],
    paddingHorizontal: theme.spacing[6],
  },
  statsScroll: {
    paddingRight: theme.spacing[6],
  },
  statCard: {
    width: 120,
    alignItems: "center",
    paddingVertical: theme.spacing[4],
    marginRight: theme.spacing[3],
  },
  statIcon: {
    fontSize: 32,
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
  quickActions: {
    flexDirection: "row",
    paddingHorizontal: theme.spacing[6],
    marginTop: theme.spacing[5],
  },
  quickActionBtn: {
    flex: 1,
    marginHorizontal: theme.spacing[1],
  },
  classFilter: {
    marginTop: theme.spacing[5],
    paddingLeft: theme.spacing[6],
  },
  classFilterScroll: {
    paddingRight: theme.spacing[6],
  },
  classFilterBadge: {
    marginRight: theme.spacing[2],
  },
  searchSection: {
    paddingHorizontal: theme.spacing[6],
    marginTop: theme.spacing[5],
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.colors.background.white,
    borderRadius: theme.borderRadius.lg,
    paddingHorizontal: theme.spacing[4],
    paddingVertical: theme.spacing[3],
    borderWidth: 1,
    borderColor: theme.colors.border.light,
  },
  searchIcon: {
    fontSize: 20,
    marginRight: theme.spacing[2],
  },
  searchInput: {
    flex: 1,
    ...theme.typography.styles.body,
    color: theme.colors.text.primary,
  },
  clearIcon: {
    fontSize: 18,
    color: theme.colors.text.tertiary,
    padding: theme.spacing[1],
  },
  bulkActions: {
    marginTop: theme.spacing[3],
    padding: theme.spacing[3],
    backgroundColor: theme.colors.primary[50],
    borderRadius: theme.borderRadius.lg,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  bulkActionsText: {
    ...theme.typography.styles.bodySmall,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.primary[700],
  },
  bulkActionsButtons: {
    flexDirection: "row",
  },
  studentListContainer: {
    flex: 1,
    marginTop: theme.spacing[5],
  },
  studentListHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: theme.spacing[6],
    marginBottom: theme.spacing[3],
  },
  studentListTitle: {
    ...theme.typography.styles.h4,
    color: theme.colors.text.primary,
  },
  selectAllText: {
    ...theme.typography.styles.bodySmall,
    color: theme.colors.primary[500],
    fontWeight: theme.typography.weights.semibold,
  },
  studentList: {
    paddingHorizontal: theme.spacing[6],
    paddingBottom: theme.spacing[6],
  },
  studentListItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: theme.spacing[4],
    marginBottom: theme.spacing[3],
  },
  studentListItemSelected: {
    borderColor: theme.colors.primary[500],
    borderWidth: 2,
    backgroundColor: theme.colors.primary[50],
  },
  studentListLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  checkboxContainer: {
    marginRight: theme.spacing[3],
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: theme.colors.border.medium,
    alignItems: "center",
    justifyContent: "center",
  },
  checkboxChecked: {
    backgroundColor: theme.colors.primary[500],
    borderColor: theme.colors.primary[500],
  },
  checkmark: {
    color: theme.colors.text.inverse,
    fontSize: 14,
    fontWeight: theme.typography.weights.bold,
  },
  studentListInfo: {
    flex: 1,
    marginLeft: theme.spacing[3],
  },
  studentListName: {
    ...theme.typography.styles.bodyLarge,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[1],
  },
  studentListClass: {
    ...theme.typography.styles.bodySmall,
    color: theme.colors.text.secondary,
    marginBottom: theme.spacing[1],
  },
  studentListNote: {
    ...theme.typography.styles.caption,
    color: theme.colors.text.tertiary,
    fontStyle: "italic",
  },
  studentListRight: {
    alignItems: "flex-end",
  },
  studentListAttendance: {
    ...theme.typography.styles.caption,
    color: theme.colors.text.tertiary,
    marginTop: theme.spacing[1],
  },
  emptyCard: {
    alignItems: "center",
    paddingVertical: theme.spacing[10],
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: theme.spacing[2],
  },
  emptyText: {
    ...theme.typography.styles.body,
    color: theme.colors.text.tertiary,
  },
});

export default TeacherDashboard;
