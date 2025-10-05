import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Card, Title, Paragraph } from 'react-native-paper';
import { Report } from '../api/reports';

export default function ReportDetailScreen({ route }: any) {
  const { report }: { report: Report } = route.params;

  return (
    <ScrollView style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <Title>{report.title}</Title>
          <Paragraph style={styles.date}>
            {new Date(report.createdAt).toLocaleDateString('tr-TR')} - {report.Teacher.User.firstName} {report.Teacher.User.lastName}
          </Paragraph>
        </Card.Content>
      </Card>

      <Card style={styles.contentCard}>
        <Card.Content>
          <Title>Rapor İçeriği</Title>
          <Paragraph style={styles.content}>{report.content}</Paragraph>
        </Card.Content>
      </Card>

      {report.mediaUrls && report.mediaUrls.length > 0 && (
        <Card style={styles.mediaCard}>
          <Card.Content>
            <Title>Ek Dosyalar</Title>
            {report.mediaUrls.map((url, index) => (
              <Paragraph key={index} style={styles.mediaUrl}>
                • {url}
              </Paragraph>
            ))}
          </Card.Content>
        </Card>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  card: {
    margin: 16,
    elevation: 2,
  },
  contentCard: {
    margin: 16,
    marginTop: 0,
    elevation: 2,
  },
  mediaCard: {
    margin: 16,
    marginTop: 0,
    elevation: 2,
  },
  date: {
    fontSize: 14,
    color: '#666',
    marginTop: 8,
  },
  content: {
    marginTop: 12,
    lineHeight: 20,
  },
  mediaUrl: {
    marginTop: 4,
    color: '#6200ea',
  },
});
