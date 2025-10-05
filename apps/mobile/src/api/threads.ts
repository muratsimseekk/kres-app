import apiClient from './client';

export interface Thread {
  id: string;
  studentId: string;
  parentId: string;
  teacherId: string;
  createdAt: string;
  Student: {
    id: string;
    firstName: string;
    lastName: string;
  };
  Teacher?: {
    User: {
      firstName: string;
      lastName: string;
    };
  };
  Parent?: {
    User: {
      firstName: string;
      lastName: string;
    };
  };
  Messages?: Message[];
}

export interface Message {
  id: string;
  body: string;
  mediaUrls?: string[];
  createdAt: string;
  Sender: {
    id: string;
    firstName: string;
    lastName: string;
    role: string;
  };
}

export interface CreateThreadRequest {
  studentId: string;
}

export interface CreateMessageRequest {
  body: string;
  mediaUrls?: string[];
}

export const threadsApi = {
  getMyThreads: async (): Promise<Thread[]> => {
    const response = await apiClient.get('/threads');
    return response.data;
  },

  createOrGetThread: async (data: CreateThreadRequest): Promise<Thread> => {
    const response = await apiClient.post('/threads', data);
    return response.data;
  },

  getThreadMessages: async (threadId: string): Promise<Message[]> => {
    const response = await apiClient.get(`/threads/${threadId}/messages`);
    return response.data;
  },

  sendMessage: async (threadId: string, data: CreateMessageRequest): Promise<Message> => {
    const response = await apiClient.post(`/threads/${threadId}/messages`, data);
    return response.data;
  },
};
