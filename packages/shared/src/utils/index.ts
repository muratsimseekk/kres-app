import { z } from 'zod';

// Date utilities
export const formatDate = (date: string | Date): string => {
  const d = new Date(date);
  return d.toLocaleDateString('tr-TR');
};

export const formatDateTime = (date: string | Date): string => {
  const d = new Date(date);
  return d.toLocaleString('tr-TR');
};

export const formatTime = (date: string | Date): string => {
  const d = new Date(date);
  return d.toLocaleTimeString('tr-TR', {
    hour: '2-digit',
    minute: '2-digit',
  });
};

// Validation schemas
export const emailSchema = z.string().email('Geçerli bir e-posta adresi giriniz');
export const passwordSchema = z.string().min(8, 'Şifre en az 8 karakter olmalıdır');
export const nameSchema = z.string().min(2, 'Ad en az 2 karakter olmalıdır');
export const tcknSchema = z.string().length(11, 'TCKN 11 haneli olmalıdır').regex(/^\d+$/, 'TCKN sadece rakam içermelidir');

// Common validation schemas
export const loginSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
});

export const registerSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
  firstName: nameSchema,
  lastName: nameSchema,
  role: z.enum(['ADMIN', 'TEACHER', 'PARENT']),
  tckn: tcknSchema.optional(),
});

export const createStudentSchema = z.object({
  tckn: tcknSchema,
  firstName: nameSchema,
  lastName: nameSchema,
  birthDate: z.string().optional(),
  classId: z.string().optional(),
  parentId: z.string(),
  relationship: z.enum(['MOTHER', 'FATHER', 'GUARDIAN']),
});

export const createReportSchema = z.object({
  studentId: z.string(),
  title: z.string().min(1, 'Başlık gerekli'),
  content: z.string().min(1, 'İçerik gerekli'),
  mediaUrls: z.array(z.string().url()).optional(),
});

export const createMessageSchema = z.object({
  body: z.string().min(1, 'Mesaj gerekli'),
  mediaUrls: z.array(z.string().url()).optional(),
});

// Role helpers
export const getRoleDisplayName = (role: string): string => {
  switch (role) {
    case 'ADMIN':
      return 'Yönetici';
    case 'TEACHER':
      return 'Öğretmen';
    case 'PARENT':
      return 'Veli';
    default:
      return 'Bilinmeyen';
  }
};

export const getRelationshipDisplayName = (relationship: string): string => {
  switch (relationship) {
    case 'MOTHER':
      return 'Anne';
    case 'FATHER':
      return 'Baba';
    case 'GUARDIAN':
      return 'Vasi';
    default:
      return 'Bilinmeyen';
  }
};

// API response helpers
export const createApiResponse = <T>(data: T, message?: string) => ({
  success: true,
  data,
  message,
});

export const createApiError = (message: string, code?: string) => ({
  success: false,
  error: {
    message,
    code,
  },
});
