import apiClient from './client';

export interface Student {
  id: string;
  firstName: string;
  lastName: string;
  birthDate?: string;
  relationship?: string;
  Class?: {
    id: string;
    name: string;
  };
}

export interface CreateStudentRequest {
  tckn: string;
  firstName: string;
  lastName: string;
  birthDate?: string;
  classId?: string;
  parentId: string;
  relationship: string;
}

export const studentsApi = {
  getMyStudents: async (): Promise<Student[]> => {
    const response = await apiClient.get('/students/me');
    return response.data;
  },

  getStudent: async (id: string): Promise<Student> => {
    const response = await apiClient.get(`/students/${id}`);
    return response.data;
  },

  createStudent: async (data: CreateStudentRequest): Promise<Student> => {
    const response = await apiClient.post('/students', data);
    return response.data;
  },
};
