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
  TextInput,
  Modal,
} from "react-native";

interface Summary {
  sinifSayisi: number;
  ogrenciSayisi: number;
  sonRapor: {
    tarih: string;
    baslik: string;
  } | null;
}

interface Sinif {
  id: string;
  ad: string;
  sube: string;
  donem: string;
  seviye: string;
  ogrenciSayisi: number;
}

interface Ogrenci {
  id: string;
  ad: string;
  soyad: string;
  tcNo: string;
  sinif: string;
  sonRapor: {
    id: string;
    baslik: string;
    tarih: string;
  } | null;
}

interface EgitimciDashboardScreenProps {
  egitimciId: string;
  onLogout: () => void;
}

export default function EgitimciDashboardScreen({
  egitimciId,
  onLogout,
}: EgitimciDashboardScreenProps) {
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [summary, setSummary] = useState<Summary | null>(null);
  const [siniflar, setSiniflar] = useState<Sinif[]>([]);
  const [ogrenciler, setOgrenciler] = useState<Ogrenci[]>([]);
  const [selectedView, setSelectedView] = useState<
    "overview" | "classes" | "students"
  >("overview");

  // Rapor yazma modal state
  const [raporModalVisible, setRaporModalVisible] = useState(false);
  const [selectedOgrenci, setSelectedOgrenci] = useState<Ogrenci | null>(null);
  const [raporForm, setRaporForm] = useState({
    baslik: "",
    icerik: "",
  });

  const API_URL = "http://localhost:3000";

  const fetchData = async () => {
    try {
      // Özet bilgileri
      const summaryRes = await fetch(
        `${API_URL}/egitimci/dashboard/summary/${egitimciId}`
      );
      const summaryData = await summaryRes.json();
      setSummary(summaryData);

      // Sınıflar
      const classesRes = await fetch(
        `${API_URL}/egitimci/dashboard/classes/${egitimciId}`
      );
      const classesData = await classesRes.json();
      setSiniflar(classesData);

      // Öğrenciler
      const studentsRes = await fetch(
        `${API_URL}/egitimci/dashboard/students/${egitimciId}`
      );
      const studentsData = await studentsRes.json();
      setOgrenciler(studentsData);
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
  }, [egitimciId]);

  const onRefresh = () => {
    setRefreshing(true);
    fetchData();
  };

  const handleRaporYaz = (ogrenci: Ogrenci) => {
    setSelectedOgrenci(ogrenci);
    setRaporModalVisible(true);
  };

  const handleRaporGonder = async () => {
    if (!raporForm.baslik || !raporForm.icerik) {
      Alert.alert("Uyarı", "Lütfen tüm alanları doldurun");
      return;
    }

    try {
      const response = await fetch(
        `${API_URL}/egitimci/dashboard/report/${egitimciId}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ogrenciId: selectedOgrenci?.id,
            baslik: raporForm.baslik,
            icerik: raporForm.icerik,
          }),
        }
      );

      if (response.ok) {
        Alert.alert("Başarılı", "Rapor başarıyla oluşturuldu");
        setRaporModalVisible(false);
        setRaporForm({ baslik: "", icerik: "" });
        fetchData(); // Verileri yenile
      } else {
        const error = await response.json();
        Alert.alert("Hata", error.message || "Rapor oluşturulamadı");
      }
    } catch (error) {
      console.error("Rapor gönderme hatası:", error);
      Alert.alert("Hata", "Rapor gönderilirken bir hata oluştu");
    }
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
        <Text style={styles.headerTitle}>Eğitimci Dashboard</Text>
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
            📊 Özet
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, selectedView === "classes" && styles.activeTab]}
          onPress={() => setSelectedView("classes")}
        >
          <Text
            style={[
              styles.tabText,
              selectedView === "classes" && styles.activeTabText,
            ]}
          >
            📚 Sınıflar
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, selectedView === "students" && styles.activeTab]}
          onPress={() => setSelectedView("students")}
        >
          <Text
            style={[
              styles.tabText,
              selectedView === "students" && styles.activeTabText,
            ]}
          >
            👶 Öğrenciler
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scrollView}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Overview */}
        {selectedView === "overview" && summary && (
          <View style={styles.content}>
            <Text style={styles.sectionTitle}>📊 Genel Bakış</Text>

            <View style={styles.statsContainer}>
              <View style={styles.statCard}>
                <Text style={styles.statNumber}>{summary.sinifSayisi}</Text>
                <Text style={styles.statLabel}>Sınıf</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statNumber}>{summary.ogrenciSayisi}</Text>
                <Text style={styles.statLabel}>Öğrenci</Text>
              </View>
            </View>

            {summary.sonRapor && (
              <View style={styles.lastReportCard}>
                <Text style={styles.lastReportTitle}>Son Rapor</Text>
                <Text style={styles.lastReportContent}>
                  {summary.sonRapor.baslik}
                </Text>
                <Text style={styles.lastReportDate}>
                  {new Date(summary.sonRapor.tarih).toLocaleDateString("tr-TR")}
                </Text>
              </View>
            )}
          </View>
        )}

        {/* Sınıflar */}
        {selectedView === "classes" && (
          <View style={styles.content}>
            <Text style={styles.sectionTitle}>📚 Sınıflarım</Text>
            {siniflar.map((sinif) => (
              <View key={sinif.id} style={styles.classCard}>
                <View style={styles.classHeader}>
                  <Text style={styles.className}>
                    {sinif.ad}-{sinif.sube}
                  </Text>
                  <Text style={styles.classBadge}>
                    {sinif.ogrenciSayisi} öğrenci
                  </Text>
                </View>
                <Text style={styles.classInfo}>
                  {sinif.seviye} • {sinif.donem}
                </Text>
              </View>
            ))}
          </View>
        )}

        {/* Öğrenciler */}
        {selectedView === "students" && (
          <View style={styles.content}>
            <Text style={styles.sectionTitle}>👶 Öğrencilerim</Text>
            {ogrenciler.map((ogrenci) => (
              <View key={ogrenci.id} style={styles.studentCard}>
                <View style={styles.studentHeader}>
                  <Text style={styles.studentName}>
                    {ogrenci.ad} {ogrenci.soyad}
                  </Text>
                  <Text style={styles.studentClass}>{ogrenci.sinif}</Text>
                </View>
                {ogrenci.sonRapor && (
                  <Text style={styles.studentLastReport}>
                    Son rapor: {ogrenci.sonRapor.baslik} (
                    {new Date(ogrenci.sonRapor.tarih).toLocaleDateString(
                      "tr-TR"
                    )}
                    )
                  </Text>
                )}
                <TouchableOpacity
                  style={styles.reportButton}
                  onPress={() => handleRaporYaz(ogrenci)}
                >
                  <Text style={styles.reportButtonText}>📝 Rapor Yaz</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        )}
      </ScrollView>

      {/* Rapor Yazma Modal */}
      <Modal
        visible={raporModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setRaporModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>📝 Rapor Yaz</Text>
              <TouchableOpacity
                onPress={() => setRaporModalVisible(false)}
                style={styles.modalCloseButton}
              >
                <Text style={styles.modalCloseButtonText}>✕</Text>
              </TouchableOpacity>
            </View>

            {selectedOgrenci && (
              <Text style={styles.modalStudent}>
                Öğrenci: {selectedOgrenci.ad} {selectedOgrenci.soyad}
              </Text>
            )}

            <Text style={styles.inputLabel}>Başlık</Text>
            <TextInput
              style={styles.input}
              placeholder="Rapor başlığı"
              value={raporForm.baslik}
              onChangeText={(text) =>
                setRaporForm({ ...raporForm, baslik: text })
              }
            />

            <Text style={styles.inputLabel}>İçerik</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Rapor içeriği"
              value={raporForm.icerik}
              onChangeText={(text) =>
                setRaporForm({ ...raporForm, icerik: text })
              }
              multiline
              numberOfLines={6}
            />

            <TouchableOpacity
              style={styles.submitButton}
              onPress={handleRaporGonder}
            >
              <Text style={styles.submitButtonText}>Gönder</Text>
            </TouchableOpacity>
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
    marginBottom: 15,
    color: "#333",
  },
  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  statCard: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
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
    fontSize: 32,
    fontWeight: "bold",
    color: "#6200ea",
  },
  statLabel: {
    fontSize: 14,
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
    fontSize: 14,
    fontWeight: "bold",
    color: "#666",
    marginBottom: 5,
  },
  lastReportContent: {
    fontSize: 16,
    color: "#333",
    marginBottom: 5,
  },
  lastReportDate: {
    fontSize: 12,
    color: "#999",
  },
  classCard: {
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
  classHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 5,
  },
  className: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  classBadge: {
    backgroundColor: "#6200ea",
    color: "#fff",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 15,
    fontSize: 12,
  },
  classInfo: {
    fontSize: 14,
    color: "#666",
  },
  studentCard: {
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
  studentHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 5,
  },
  studentName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
  },
  studentClass: {
    fontSize: 14,
    color: "#666",
  },
  studentLastReport: {
    fontSize: 12,
    color: "#999",
    marginBottom: 10,
  },
  reportButton: {
    backgroundColor: "#6200ea",
    padding: 10,
    borderRadius: 5,
    alignItems: "center",
  },
  reportButtonText: {
    color: "#fff",
    fontWeight: "bold",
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
    borderRadius: 10,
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
  modalStudent: {
    fontSize: 16,
    color: "#666",
    marginBottom: 15,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 5,
    padding: 10,
    marginBottom: 15,
    fontSize: 16,
  },
  textArea: {
    height: 120,
    textAlignVertical: "top",
  },
  submitButton: {
    backgroundColor: "#6200ea",
    padding: 15,
    borderRadius: 5,
    alignItems: "center",
  },
  submitButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});
