export interface User {
  _id: string;
  email: string;
  nickname: string;
  avatar?: string;
  jobTitle?: string;
  experience?: string;
  techStack: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Subscription {
  _id: string;
  userId: string;
  topics: string[];
  frequency: 'daily' | 'weekly' | 'monthly';
  preferredTime: string;
  preferredDay: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Notification {
  _id: string;
  userId: string;
  title: string;
  summary: string;
  htmlContent: string;
  topics: string[];
  isRead: boolean;
  generatedAt: string;
  createdAt: string;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  message?: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}
