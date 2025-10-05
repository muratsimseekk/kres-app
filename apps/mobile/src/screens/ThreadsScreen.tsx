import React from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { Card, Title, Paragraph, ActivityIndicator } from 'react-native-paper';
import { useQuery } from '@tanstack/react-query';
import { threadsApi, Thread } from '../api/threads';

export default function ThreadsScreen({ navigation }: any) {
  const { data: threads, isLoading, error } = useQuery({
    queryKey: ['threads'],
    queryFn: threadsApi.getMyThreads,
  });

  const renderThread = ({ item }: { item: Thread }) => {
    const getThreadTitle = () => {
      if (item.Student) {
        return `${item.Student.firstName} ${item.Student.lastName}`;
      }
      return 'Bilinmeyen Öğrenci';
    };

    const getLastMessage = () => {
      if (item.Messages && item.Messages.length > 0) {
        const lastMessage = item.Messages[0];
        return `${lastMessage.Sender.firstName}: ${lastMessage.body}`;
      }
      return 'Henüz mesaj yok';
    };

    return (
      <TouchableOpacity
        onPress={() => navigation.navigate('Chat', { threadId: item.id, threadTitle: getThreadTitle() })}
      >
        <Card style={styles.threadCard}>
          <Card.Content>
            <Title>{getThreadTitle()}</Title>
            <Paragraph numberOfLines={2}>{getLastMessage()}</Paragraph>
            <Paragraph style={styles.date}>
              {new Date(item.createdAt).toLocaleDateString('tr-TR')}
            </Paragraph>
          </Card.Content>
        </Card>
      </TouchableOpacity>
    );
  };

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
        <Paragraph>Mesajlar yüklenemedi</Paragraph>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={threads}
        renderItem={renderThread}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.center}>
            <Paragraph>Henüz mesajınız yok</Paragraph>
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
  threadCard: {
    marginBottom: 12,
    elevation: 2,
  },
  date: {
    fontSize: 12,
    color: '#666',
    marginTop: 8,
  },
});
