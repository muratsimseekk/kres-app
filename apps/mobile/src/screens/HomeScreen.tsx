import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Card, Title, Paragraph, Button } from 'react-native-paper';
import { useAuthStore } from '../store/auth';

export default function HomeScreen({ navigation }: any) {
  const { user } = useAuthStore();

  const getWelcomeMessage = () => {
    switch (user?.role) {
      case 'PARENT':
        return 'Hoş geldiniz! Öğrencilerinizin gelişimini takip edebilirsiniz.';
      case 'TEACHER':
        return 'Hoş geldiniz! Sınıfınızı yönetebilir ve raporlar oluşturabilirsiniz.';
      case 'ADMIN':
        return 'Hoş geldiniz! Sistem yönetimi için gerekli araçlara erişebilirsiniz.';
      default:
        return 'Hoş geldiniz!';
    }
  };

  const getQuickActions = () => {
    const actions = [];
    
    if (user?.role === 'PARENT') {
      actions.push(
        {
          title: 'Öğrencilerim',
          description: 'Öğrencilerinizi görüntüleyin',
          onPress: () => navigation.navigate('Students'),
        }
      );
    }
    
    actions.push(
      {
        title: 'Mesajlar',
        description: 'Öğretmenlerle iletişim kurun',
        onPress: () => navigation.navigate('Chat'),
      }
    );
    
    return actions;
  };

  return (
    <ScrollView style={styles.container}>
      <Card style={styles.welcomeCard}>
        <Card.Content>
          <Title>Merhaba {user?.firstName}!</Title>
          <Paragraph>{getWelcomeMessage()}</Paragraph>
        </Card.Content>
      </Card>

      <Title style={styles.sectionTitle}>Hızlı İşlemler</Title>
      
      {getQuickActions().map((action, index) => (
        <Card key={index} style={styles.actionCard}>
          <Card.Content>
            <Title>{action.title}</Title>
            <Paragraph>{action.description}</Paragraph>
            <Button mode="contained" onPress={action.onPress} style={styles.actionButton}>
              Aç
            </Button>
          </Card.Content>
        </Card>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f5f5f5',
  },
  welcomeCard: {
    marginBottom: 20,
    elevation: 2,
  },
  sectionTitle: {
    marginBottom: 16,
    fontSize: 18,
    fontWeight: 'bold',
  },
  actionCard: {
    marginBottom: 12,
    elevation: 2,
  },
  actionButton: {
    marginTop: 8,
  },
});
