import apiClient from './client';

export interface VeliDashboardSummary {
  veli: {
    id: string;
    ad: string;
    soyad: string;
    email: string;
    phone?: string;
  };
  ogrenci: {
    id: string;
    ad: string;
    soyad: string;
    tcNo: string;
    dogumTarihi: string;
    sinif: {
      id: string;
      ad: string;
      kapasite: number;
      mevcutOgrenciSayisi: number;
    };
  };
  ogretmenler: Array<{
    id: string;
    ad: string;
    soyad: string;
    email: string;
    phone?: string;
  }>;
  sonRaporlar: Array<{
    id: string;
    baslik: string;
    icerik: string;
    tarih: string;
    ogretmen: string;
    tip: 'not' | 'duyuru' | 'rapor';
  }>;
}

export interface VeliDashboardReports {
  raporlar: Array<{
    id: string;
    baslik: string;
    icerik: string;
    tarih: string;
    ogretmen: string;
    tip: 'not' | 'duyuru' | 'rapor';
  }>;
}

export const veliDashboardApi = {
  getSummary: async (veliId: string): Promise<VeliDashboardSummary> => {
    const response = await apiClient.get(`/veli/dashboard/summary/${veliId}`);
    return response.data;
  },

  getStudent: async (veliId: string) => {
    const response = await apiClient.get(`/veli/dashboard/student/${veliId}`);
    return response.data;
  },

  getReports: async (veliId: string): Promise<VeliDashboardReports> => {
    const response = await apiClient.get(`/veli/dashboard/reports/${veliId}`);
    return response.data;
  },

  getTeachers: async (veliId: string) => {
    const response = await apiClient.get(`/veli/dashboard/teachers/${veliId}`);
    return response.data;
  },

  getReportDetail: async (veliId: string, raporId: string) => {
    const response = await apiClient.get(`/veli/dashboard/report/${veliId}/${raporId}`);
    return response.data;
  },
};
