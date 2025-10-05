import React, { useState, useEffect, useRef } from 'react';
import { View, StyleSheet, FlatList, KeyboardAvoidingView, Platform } from 'react-native';
import { Card, Title, Paragraph, TextInput, Button, ActivityIndicator } from 'react-native-paper';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { threadsApi, Message } from '../api/threads';
import { useAuthStore } from '../store/auth';
import { io, Socket } from 'socket.io-client';

export default function ChatScreen({ route }: any) {
  const { threadId, threadTitle } = route.params;
  const [message, setMessage] = useState('');
  const [socket, setSocket] = useState<Socket | null>(null);
  const flatListRef = useRef<FlatList>(null);
  const { user } = useAuthStore();
  const queryClient = useQueryClient();

  const { data: messages, isLoading } = useQuery({
    queryKey: ['messages', threadId],
    queryFn: () => threadsApi.getThreadMessages(threadId),
  });

  const sendMessageMutation = useMutation({
    mutationFn: (data: { body: string; mediaUrls?: string[] }) => 
      threadsApi.sendMessage(threadId, data),
    onSuccess: () => {
      setMessage('');
      queryClient.invalidateQueries({ queryKey: ['messages', threadId] });
    },
  });

  useEffect(() => {
    // Initialize socket connection
    const newSocket = io(process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3000/realtime', {
      auth: {
        token: useAuthStore.getState().accessToken,
      },
    });

    newSocket.on('connect', () => {
      console.log('Socket connected');
      newSocket.emit('join_thread', { threadId });
    });

    newSocket.on('message:new', (newMessage: Message) => {
      queryClient.setQueryData(['messages', threadId], (oldData: Message[] = []) => {
        return [...oldData, newMessage];
      });
    });

    setSocket(newSocket);

    return () => {
      newSocket.disconnect();
    };
  }, [threadId, queryClient]);

  const handleSendMessage = () => {
    if (!message.trim()) return;

    sendMessageMutation.mutate({
      body: message.trim(),
    });
  };

  const renderMessage = ({ item }: { item: Message }) => {
    const isMyMessage = item.Sender.id === user?.id;
    
    return (
      <View style={[
        styles.messageContainer,
        isMyMessage ? styles.myMessage : styles.otherMessage
      ]}>
        <Card style={[
          styles.messageCard,
          isMyMessage ? styles.myMessageCard : styles.otherMessageCard
        ]}>
          <Card.Content>
            <Paragraph style={styles.messageText}>{item.body}</Paragraph>
            <Paragraph style={styles.messageTime}>
              {new Date(item.createdAt).toLocaleTimeString('tr-TR', {
                hour: '2-digit',
                minute: '2-digit',
              })}
            </Paragraph>
          </Card.Content>
        </Card>
      </View>
    );
  };

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.header}>
        <Title>{threadTitle}</Title>
      </View>

      <FlatList
        ref={flatListRef}
        data={messages}
        renderItem={renderMessage}
        keyExtractor={(item) => item.id}
        style={styles.messagesList}
        onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
      />

      <View style={styles.inputContainer}>
        <TextInput
          value={message}
          onChangeText={setMessage}
          placeholder="Mesajınızı yazın..."
          style={styles.messageInput}
          multiline
        />
        <Button
          mode="contained"
          onPress={handleSendMessage}
          disabled={!message.trim() || sendMessageMutation.isPending}
          style={styles.sendButton}
        >
          Gönder
        </Button>
      </View>
    </KeyboardAvoidingView>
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
  header: {
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  messagesList: {
    flex: 1,
    padding: 16,
  },
  messageContainer: {
    marginBottom: 8,
  },
  myMessage: {
    alignItems: 'flex-end',
  },
  otherMessage: {
    alignItems: 'flex-start',
  },
  messageCard: {
    maxWidth: '80%',
  },
  myMessageCard: {
    backgroundColor: '#6200ea',
  },
  otherMessageCard: {
    backgroundColor: '#fff',
  },
  messageText: {
    color: '#000',
  },
  messageTime: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  inputContainer: {
    flexDirection: 'row',
    padding: 16,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  messageInput: {
    flex: 1,
    marginRight: 8,
  },
  sendButton: {
    alignSelf: 'flex-end',
  },
});
