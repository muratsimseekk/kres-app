import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  ActivityIndicator,
  Alert,
  Modal,
} from "react-native";

interface Summary {
  ogrenciSayisi: number;
  raporSayisi: number;
  sinifMevcudu: number;
  sonRapor: {
    id: string;
    baslik: string;
    tarih: string;
    egitimci: string;
  } | null;
}

interface Student {
  id: string;
  ad: string;
  soyad: string;
  tcNo: string;
  dogumTarihi: string;
  sinif: {
    ad: string;
    sube: string;
    seviye: string;
  } | null;
}

interface Report {
  id: string;
  baslik: string;
  icerik: string;
  mediaUrls: any[];
  tarih: string;
  egitimci: {
    ad: string;
    soyad: string;
    brans: string;
  } | null;
}

interface Teacher {
  id: string;
  ad: string;
  soyad: string;
  brans: string;
  email: string;
  phone: string;
}

interface VeliDashboardScreenProps {
  veliId: string;
  onLogout: () => void;
}

export default function VeliDashboardScreen({
  veliId,
  onLogout,
}: VeliDashboardScreenProps) {
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [summary, setSummary] = useState<Summary | null>(null);
  const [student, setStudent] = useState<Student | null>(null);
  const [reports, setReports] = useState<Report[]>([]);
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [selectedView, setSelectedView] = useState<
    "overview" | "reports" | "teachers"
  >("overview");

  // Rapor detay modal
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);
  const [reportModalVisible, setReportModalVisible] = useState(false);

  const API_URL = "http://localhost:3000";

  const fetchData = async () => {
    try {
      // Özet bilgileri
      const summaryRes = await fetch(
        `${API_URL}/veli/dashboard/summary/${veliId}`
      );
      const summaryData = await summaryRes.json();
      setSummary(summaryData);

      // Öğrenci bilgileri
      const studentRes = await fetch(
        `${API_URL}/veli/dashboard/student/${veliId}`
      );
      const studentData = await studentRes.json();
      setStudent(studentData);

      // Raporlar
      const reportsRes = await fetch(
        `${API_URL}/veli/dashboard/reports/${veliId}`
      );
      const reportsData = await reportsRes.json();
      setReports(reportsData);

      // Öğretmenler
      const teachersRes = await fetch(
        `${API_URL}/veli/dashboard/teachers/${veliId}`
      );
      const teachersData = await teachersRes.json();
      setTeachers(teachersData);
    } catch (error) {
      console.error("Veri yükleme hatası:", error);
      Alert.alert("Hata", "Veriler yüklenirken bir hata oluştu");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [veliId]);

  const onRefresh = () => {
    setRefreshing(true);
    fetchData();
  };

  const handleReportPress = (report: Report) => {
    setSelectedReport(report);
    setReportModalVisible(true);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("tr-TR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const calculateAge = (birthDate: string) => {
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    return age;
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#6200ea" />
        <Text style={styles.loadingText}>Yükleniyor...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Veli Portal</Text>
          {student && (
            <Text style={styles.headerSubtitle}>
              {student.ad} {student.soyad}
            </Text>
          )}
        </View>
        <TouchableOpacity onPress={onLogout} style={styles.logoutButton}>
          <Text style={styles.logoutButtonText}>Çıkış</Text>
        </TouchableOpacity>
      </View>

      {/* Tab Navigation */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab, selectedView === "overview" && styles.activeTab]}
          onPress={() => setSelectedView("overview")}
        >
          <Text
            style={[
              styles.tabText,
              selectedView === "overview" && styles.activeTabText,
            ]}
          >
            📊 Genel
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, selectedView === "reports" && styles.activeTab]}
          onPress={() => setSelectedView("reports")}
        >
          <Text
            style={[
              styles.tabText,
              selectedView === "reports" && styles.activeTabText,
            ]}
          >
            📝 Raporlar
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, selectedView === "teachers" && styles.activeTab]}
          onPress={() => setSelectedView("teachers")}
        >
          <Text
            style={[
              styles.tabText,
              selectedView === "teachers" && styles.activeTabText,
            ]}
          >
            👩‍🏫 Öğretmenler
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scrollView}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Genel Bakış */}
        {selectedView === "overview" && (
          <View style={styles.content}>
            {/* Öğrenci Kartı */}
            {student && (
              <View style={styles.studentCard}>
                <View style={styles.studentAvatar}>
                  <Text style={styles.studentAvatarText}>
                    {student.ad[0]}
                    {student.soyad[0]}
                  </Text>
                </View>
                <View style={styles.studentInfo}>
                  <Text style={styles.studentName}>
                    {student.ad} {student.soyad}
                  </Text>
                  {student.sinif && (
                    <Text style={styles.studentClass}>
                      {student.sinif.ad}-{student.sinif.sube} • {student.sinif.seviye}
                    </Text>
                  )}
                  <Text style={styles.studentAge}>
                    {calculateAge(student.dogumTarihi)} yaşında
                  </Text>
                </View>
              </View>
            )}

            {/* İstatistikler */}
            {summary && (
              <>
                <Text style={styles.sectionTitle}>📊 İstatistikler</Text>
                <View style={styles.statsContainer}>
                  <View style={styles.statCard}>
                    <Text style={styles.statNumber}>{summary.raporSayisi}</Text>
                    <Text style={styles.statLabel}>Rapor</Text>
                  </View>
                  <View style={styles.statCard}>
                    <Text style={styles.statNumber}>{teachers.length}</Text>
                    <Text style={styles.statLabel}>Öğretmen</Text>
                  </View>
                  <View style={styles.statCard}>
                    <Text style={styles.statNumber}>{summary.sinifMevcudu}</Text>
                    <Text style={styles.statLabel}>Sınıf Mevcudu</Text>
                  </View>
                </View>

                {/* Son Rapor */}
                {summary.sonRapor && (
                  <View style={styles.lastReportCard}>
                    <Text style={styles.lastReportTitle}>📝 Son Rapor</Text>
                    <Text style={styles.lastReportContent}>
                      {summary.sonRapor.baslik}
                    </Text>
                    <Text style={styles.lastReportTeacher}>
                      {summary.sonRapor.egitimci}
                    </Text>
                    <Text style={styles.lastReportDate}>
                      {formatDate(summary.sonRapor.tarih)}
                    </Text>
                  </View>
                )}
              </>
            )}
          </View>
        )}

        {/* Raporlar */}
        {selectedView === "reports" && (
          <View style={styles.content}>
            <Text style={styles.sectionTitle}>📝 Öğretmen Raporları</Text>
            {reports.length === 0 ? (
              <View style={styles.emptyState}>
                <Text style={styles.emptyStateText}>
                  Henüz rapor bulunmuyor
                </Text>
              </View>
            ) : (
              reports.map((report) => (
                <TouchableOpacity
                  key={report.id}
                  style={styles.reportCard}
                  onPress={() => handleReportPress(report)}
                >
                  <View style={styles.reportHeader}>
                    <Text style={styles.reportTitle}>{report.baslik}</Text>
                    <Text style={styles.reportDate}>
                      {formatDate(report.tarih)}
                    </Text>
                  </View>
                  {report.egitimci && (
                    <Text style={styles.reportTeacher}>
                      {report.egitimci.ad} {report.egitimci.soyad} (
                      {report.egitimci.brans})
                    </Text>
                  )}
                  <Text style={styles.reportPreview} numberOfLines={2}>
                    {report.icerik}
                  </Text>
                </TouchableOpacity>
              ))
            )}
          </View>
        )}

        {/* Öğretmenler */}
        {selectedView === "teachers" && (
          <View style={styles.content}>
            <Text style={styles.sectionTitle}>👩‍🏫 Öğretmenler</Text>
            {teachers.map((teacher) => (
              <View key={teacher.id} style={styles.teacherCard}>
                <View style={styles.teacherAvatar}>
                  <Text style={styles.teacherAvatarText}>
                    {teacher.ad[0]}
                    {teacher.soyad[0]}
                  </Text>
                </View>
                <View style={styles.teacherInfo}>
                  <Text style={styles.teacherName}>
                    {teacher.ad} {teacher.soyad}
                  </Text>
                  <Text style={styles.teacherBranch}>{teacher.brans}</Text>
                  {teacher.email && (
                    <Text style={styles.teacherContact}>📧 {teacher.email}</Text>
                  )}
                  {teacher.phone && (
                    <Text style={styles.teacherContact}>📞 {teacher.phone}</Text>
                  )}
                </View>
              </View>
            ))}
          </View>
        )}
      </ScrollView>

      {/* Rapor Detay Modal */}
      <Modal
        visible={reportModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setReportModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>📝 Rapor Detayı</Text>
              <TouchableOpacity
                onPress={() => setReportModalVisible(false)}
                style={styles.modalCloseButton}
              >
                <Text style={styles.modalCloseButtonText}>✕</Text>
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalScrollView}>
              {selectedReport && (
                <>
                  <Text style={styles.modalReportTitle}>
                    {selectedReport.baslik}
                  </Text>
                  <Text style={styles.modalReportDate}>
                    {formatDate(selectedReport.tarih)}
                  </Text>
                  {selectedReport.egitimci && (
                    <Text style={styles.modalReportTeacher}>
                      {selectedReport.egitimci.ad} {selectedReport.egitimci.soyad}{" "}
                      ({selectedReport.egitimci.brans})
                    </Text>
                  )}
                  <View style={styles.modalDivider} />
                  <Text style={styles.modalReportContent}>
                    {selectedReport.icerik}
                  </Text>
                </>
              )}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: "#666",
  },
  header: {
    backgroundColor: "#6200ea",
    padding: 20,
    paddingTop: 50,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
  },
  headerSubtitle: {
    fontSize: 16,
    color: "#e0e0e0",
    marginTop: 5,
  },
  logoutButton: {
    backgroundColor: "#fff",
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 5,
  },
  logoutButtonText: {
    color: "#6200ea",
    fontWeight: "bold",
  },
  tabContainer: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  tab: {
    flex: 1,
    padding: 15,
    alignItems: "center",
  },
  activeTab: {
    borderBottomWidth: 3,
    borderBottomColor: "#6200ea",
  },
  tabText: {
    fontSize: 14,
    color: "#666",
  },
  activeTabText: {
    color: "#6200ea",
    fontWeight: "bold",
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 15,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 10,
    marginBottom: 15,
    color: "#333",
  },
  studentCard: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
    flexDirection: "row",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  studentAvatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: "#6200ea",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },
  studentAvatarText: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
  },
  studentInfo: {
    flex: 1,
  },
  studentName: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
  },
  studentClass: {
    fontSize: 16,
    color: "#666",
    marginTop: 5,
  },
  studentAge: {
    fontSize: 14,
    color: "#999",
    marginTop: 3,
  },
  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  statCard: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginHorizontal: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statNumber: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#6200ea",
  },
  statLabel: {
    fontSize: 12,
    color: "#666",
    marginTop: 5,
  },
  lastReportCard: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  lastReportTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 10,
  },
  lastReportContent: {
    fontSize: 16,
    color: "#333",
    marginBottom: 5,
  },
  lastReportTeacher: {
    fontSize: 14,
    color: "#666",
    marginBottom: 5,
  },
  lastReportDate: {
    fontSize: 12,
    color: "#999",
  },
  reportCard: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  reportHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 5,
  },
  reportTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
    flex: 1,
  },
  reportDate: {
    fontSize: 12,
    color: "#999",
  },
  reportTeacher: {
    fontSize: 14,
    color: "#666",
    marginBottom: 5,
  },
  reportPreview: {
    fontSize: 14,
    color: "#999",
    marginTop: 5,
  },
  teacherCard: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    flexDirection: "row",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  teacherAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#6200ea",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },
  teacherAvatarText: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
  },
  teacherInfo: {
    flex: 1,
  },
  teacherName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
  },
  teacherBranch: {
    fontSize: 14,
    color: "#6200ea",
    marginTop: 3,
  },
  teacherContact: {
    fontSize: 13,
    color: "#666",
    marginTop: 3,
  },
  emptyState: {
    padding: 40,
    alignItems: "center",
  },
  emptyStateText: {
    fontSize: 16,
    color: "#999",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: "#fff",
    width: "90%",
    maxHeight: "80%",
    borderRadius: 15,
    padding: 20,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
  },
  modalCloseButton: {
    padding: 5,
  },
  modalCloseButtonText: {
    fontSize: 24,
    color: "#666",
  },
  modalScrollView: {
    maxHeight: 500,
  },
  modalReportTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 5,
  },
  modalReportDate: {
    fontSize: 14,
    color: "#999",
    marginBottom: 5,
  },
  modalReportTeacher: {
    fontSize: 14,
    color: "#666",
    marginBottom: 10,
  },
  modalDivider: {
    height: 1,
    backgroundColor: "#e0e0e0",
    marginVertical: 15,
  },
  modalReportContent: {
    fontSize: 16,
    color: "#333",
    lineHeight: 24,
  },
});

