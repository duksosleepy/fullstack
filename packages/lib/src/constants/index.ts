export const APP_NAME = 'MakersG Workshop';
export const APP_DESCRIPTION = 'Electronics, Robotics & IoT Workshop in Vietnam';

// Use process.env for Node environment compatibility
declare const process: { env: Record<string, string | undefined> };
export const API_BASE_URL = (typeof process !== 'undefined' && process.env?.VITE_API_BASE_URL) || '/api';

export const ROUTES = {
  HOME: '/',
  STORE: '/store',
  SERVICES: '/services',
  ABOUT: '/about',
  AUTH: '/auth',
  PROFILE: '/profile',
} as const;
