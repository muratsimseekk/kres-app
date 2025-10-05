import apiClient from './client';

export interface Report {
  id: string;
  title: string;
  content: string;
  mediaUrls?: string[];
  createdAt: string;
  Teacher: {
    User: {
      firstName: string;
      lastName: string;
    };
  };
}

export interface CreateReportRequest {
  studentId: string;
  title: string;
  content: string;
  mediaUrls?: string[];
}

export const reportsApi = {
  getStudentReports: async (studentId: string): Promise<Report[]> => {
    const response = await apiClient.get(`/reports/students/${studentId}`);
    return response.data;
  },

  createReport: async (data: CreateReportRequest): Promise<Report> => {
    const response = await apiClient.post('/reports', data);
    return response.data;
  },
};
