import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Card, Title, Paragraph, Button, List } from 'react-native-paper';
import { useAuthStore } from '../store/auth';

export default function ProfileScreen() {
  const { user, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
  };

  return (
    <ScrollView style={styles.container}>
      <Card style={styles.profileCard}>
        <Card.Content>
          <Title>Profil Bilgileri</Title>
          <Paragraph style={styles.info}>
            <Title style={styles.label}>Ad Soyad:</Title> {user?.firstName} {user?.lastName}
          </Paragraph>
          <Paragraph style={styles.info}>
            <Title style={styles.label}>E-posta:</Title> {user?.email}
          </Paragraph>
          <Paragraph style={styles.info}>
            <Title style={styles.label}>Rol:</Title> {
              user?.role === 'PARENT' ? 'Veli' :
              user?.role === 'TEACHER' ? 'Öğretmen' :
              user?.role === 'ADMIN' ? 'Yönetici' : 'Bilinmeyen'
            }
          </Paragraph>
        </Card.Content>
      </Card>

      <Card style={styles.actionsCard}>
        <Card.Content>
          <Title>Hesap İşlemleri</Title>
          <List.Item
            title="Çıkış Yap"
            description="Hesabınızdan çıkış yapın"
            left={(props) => <List.Icon {...props} icon="logout" />}
            onPress={handleLogout}
          />
        </Card.Content>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  profileCard: {
    margin: 16,
    elevation: 2,
  },
  actionsCard: {
    margin: 16,
    marginTop: 0,
    elevation: 2,
  },
  info: {
    marginBottom: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: 'bold',
  },
});
