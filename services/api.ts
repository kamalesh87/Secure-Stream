import axios, { AxiosInstance, InternalAxiosRequestConfig } from 'axios';
import { Project, User } from '../types';

// In a real app, this would be your Spring Boot backend URL
const BASE_URL = 'http://localhost:8080/api';

const api: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor: Attach JWT Token
api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem('jwt_token');
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// --- MOCK SERVICE FOR PREVIEW PURPOSES ---
// Since the Java backend cannot run in this browser preview, we simulate the API calls.

export const mockLogin = async (username: string): Promise<{ token: string; user: User }> => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 800));
  
  if (!username) throw new Error("Username required");
  
  return {
    token: "eyJhbGciOiJIUzI1NiJ9.mock.token",
    user: {
      id: 1,
      username: username,
      email: `${username}@securestream.com`,
      roles: ['USER', 'ADMIN']
    }
  };
};

export const mockFetchProjects = async (): Promise<Project[]> => {
  await new Promise(resolve => setTimeout(resolve, 600));
  return [
    {
      id: 101,
      name: "Alpha Migration",
      description: "Migrating legacy monolith to microservices architecture securely.",
      status: "ACTIVE",
      startDate: "2023-10-01",
      ownerId: 1
    },
    {
      id: 102,
      name: "Beta Analytics Dashboard",
      description: "Real-time data visualization for enterprise clients using React and D3.",
      status: "PENDING",
      startDate: "2023-11-15",
      ownerId: 1
    },
    {
      id: 103,
      name: "Gamma Security Audit",
      description: "Comprehensive penetration testing and vulnerability assessment.",
      status: "ARCHIVED",
      startDate: "2023-08-20",
      ownerId: 2
    },
    {
        id: 104,
        name: "Delta API Gateway",
        description: "Implementation of Spring Cloud Gateway with rate limiting.",
        status: "ACTIVE",
        startDate: "2024-01-10",
        ownerId: 1
    }
  ];
};

export default api;