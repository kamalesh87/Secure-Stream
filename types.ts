export interface User {
  id: number;
  username: string;
  email: string;
  roles: string[];
}

export interface Project {
  id: number;
  name: string;
  description: string;
  status: 'ACTIVE' | 'ARCHIVED' | 'PENDING';
  startDate: string;
  ownerId: number;
  members?: User[]; // Many-to-Many relationship representation
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface LoginRequest {
  username: string;
  password?: string;
}