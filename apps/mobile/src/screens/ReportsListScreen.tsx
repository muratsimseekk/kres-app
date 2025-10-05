import React from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { Card, Title, Paragraph, ActivityIndicator } from 'react-native-paper';
import { useQuery } from '@tanstack/react-query';
import { reportsApi, Report } from '../api/reports';

export default function ReportsListScreen({ route, navigation }: any) {
  const { studentId, studentName } = route.params;

  const { data: reports, isLoading, error } = useQuery({
    queryKey: ['reports', studentId],
    queryFn: () => reportsApi.getStudentReports(studentId),
  });

  const renderReport = ({ item }: { item: Report }) => (
    <TouchableOpacity
      onPress={() => navigation.navigate('ReportDetail', { report: item })}
    >
      <Card style={styles.reportCard}>
        <Card.Content>
          <Title>{item.title}</Title>
          <Paragraph numberOfLines={2}>{item.content}</Paragraph>
          <Paragraph style={styles.date}>
            {new Date(item.createdAt).toLocaleDateString('tr-TR')} - {item.Teacher.User.firstName} {item.Teacher.User.lastName}
          </Paragraph>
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
        <Paragraph>Raporlar yüklenemedi</Paragraph>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={reports}
        renderItem={renderReport}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.center}>
            <Paragraph>Bu öğrenci için henüz rapor bulunmuyor</Paragraph>
          </View>
        }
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
    padding: 20,
  },
  list: {
    padding: 16,
  },
  reportCard: {
    marginBottom: 12,
    elevation: 2,
  },
  date: {
    fontSize: 12,
    color: '#666',
    marginTop: 8,
  },
});
