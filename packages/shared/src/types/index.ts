export enum Role {
  ADMIN = 'ADMIN',
  TEACHER = 'TEACHER',
  PARENT = 'PARENT',
}

export enum Relationship {
  MOTHER = 'MOTHER',
  FATHER = 'FATHER',
  GUARDIAN = 'GUARDIAN',
}

export enum PlatformEnum {
  IOS = 'IOS',
  ANDROID = 'ANDROID',
}

export interface User {
  id: string;
  email: string;
  role: Role;
  firstName: string;
  lastName: string;
  createdAt: string;
}

export interface Student {
  id: string;
  firstName: string;
  lastName: string;
  birthDate?: string;
  classId?: string;
  relationship?: Relationship;
  Class?: {
    id: string;
    name: string;
  };
}

export interface Report {
  id: string;
  studentId: string;
  teacherId: string;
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
  threadId: string;
  senderUserId: string;
  body: string;
  mediaUrls?: string[];
  createdAt: string;
  Sender: {
    id: string;
    firstName: string;
    lastName: string;
    role: Role;
  };
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  user: User;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role: Role;
  tckn?: string;
}
