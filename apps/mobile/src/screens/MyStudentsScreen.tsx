import React from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { Card, Title, Paragraph, List, ActivityIndicator } from 'react-native-paper';
import { useQuery } from '@tanstack/react-query';
import { studentsApi, Student } from '../api/students';

export default function MyStudentsScreen({ navigation }: any) {
  const { data: students, isLoading, error } = useQuery({
    queryKey: ['students'],
    queryFn: studentsApi.getMyStudents,
  });

  const renderStudent = ({ item }: { item: Student }) => (
    <TouchableOpacity
      onPress={() => navigation.navigate('ReportsList', { studentId: item.id, studentName: `${item.firstName} ${item.lastName}` })}
    >
      <Card style={styles.studentCard}>
        <Card.Content>
          <Title>{item.firstName} {item.lastName}</Title>
          <Paragraph>
            Sınıf: {item.Class?.name || 'Atanmamış'}
          </Paragraph>
          {item.birthDate && (
            <Paragraph>
              Doğum Tarihi: {new Date(item.birthDate).toLocaleDateString('tr-TR')}
            </Paragraph>
          )}
          {item.relationship && (
            <Paragraph>
              İlişki: {item.relationship === 'MOTHER' ? 'Anne' : item.relationship === 'FATHER' ? 'Baba' : 'Vasi'}
            </Paragraph>
          )}
        </Card.Content>
      </Card>
    </TouchableOpacity>
  );

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Paragraph>Öğrenciler yüklenemedi</Paragraph>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={students}
        renderItem={renderStudent}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  list: {
    padding: 16,
  },
  studentCard: {
    marginBottom: 12,
    elevation: 2,
  },
});
