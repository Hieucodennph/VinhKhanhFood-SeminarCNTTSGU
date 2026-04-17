export type POIType = "MAIN" | "WC" | "TICKET" | "PARKING" | "BOAT" | "FOOD";

export interface POIContent {
  name: string;
  description: string;
  history?: string;
  culture?: string;
  specialties?: string[];
  openingHours?: string;
  priceRange?: string;
  tips?: string[];
  transcript?: string;
}

export interface POI {
  id: string;
  latitude: number;
  longitude: number;
  radius: number;
  type: POIType;
  image: string;
  audioUrls?: Record<string, string>; // Keyed by language code
  content: Record<string, POIContent>; // Keyed by language code (vi, en, etc.)
  ownerId?: string;
}

export interface Route {
  id: string;
  name: Record<string, string>;
  description: Record<string, string>;
  poiIds: string[];
  type: 'food' | 'culture' | 'family' | 'evening' | 'express';
  duration: number; // minutes
  difficulty: 'easy' | 'medium' | 'hard';
  image: string;
}

export interface Tour {
  id: string;
  name: string;
  description?: string;
  duration: number;
  poiIds: string[];
  image?: string;
  createdAt: string;
}

export interface Review {
  id: string;
  poiId: string;
  username: string; // "Guest" if not logged in
  rating: number; // 1-5
  comment: string;
  createdAt: string;
  isAnonymous: boolean;
}

export interface ActiveUser {
  id: string;
  username: string;
  role: Role;
  joinedAt: string;
}

export interface AppStats {
  activeUsers: number;
  activeUsersList: ActiveUser[];
  totalGuests: number;
  totalCheckins: number; // Total QR scans
  peakHour: string;
}

export type Role = 'GUEST' | 'OWNER' | 'ADMIN';

export interface AuthState {
  isAuthenticated: boolean;
  username: string | null;
  role: Role;
}
