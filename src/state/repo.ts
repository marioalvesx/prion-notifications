import type { NotificationType, User } from '../types';

const USERS_KEY = 'prion_users_v1';
const TYPES_KEY = 'prion_types_v1';

const defaultTypes: NotificationType[] = [
  { id: '1', key: 'incidents', label: 'Incidentes' },
  { id: '2', key: 'reports', label: 'Relatórios' },
  { id: '3', key: 'maintenance', label: 'Manutenção' },
];

const defaultUsers: User[] = [
  {
    id: 'u1',
    name: 'Alice',
    email: 'alice@empresa.com',
    allowedTypes: ['incidents', 'reports'],
    channels: { email: true },
  },
  { id: 'u2', name: 'Bruno', email: 'bruno@empresa.com', allowedTypes: [], channels: { email: true } },
  { id: 'u3', name: 'Carla', email: 'carla@empresa.com', allowedTypes: ['maintenance'], channels: { email: false } },
];

function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

// Tipos
export function loadTypes(): NotificationType[] {
  const types = safeParse<NotificationType[]>(localStorage.getItem(TYPES_KEY), defaultTypes);
  if (!localStorage.getItem(TYPES_KEY)) localStorage.setItem(TYPES_KEY, JSON.stringify(types));
  return types;
}

export function saveTypes(types: NotificationType[]) {
  localStorage.setItem(TYPES_KEY, JSON.stringify(types));
}

// Usuários
export function loadUsers(): User[] {
  const users = safeParse<User[]>(localStorage.getItem(USERS_KEY), defaultUsers);
  if (!localStorage.getItem(USERS_KEY)) localStorage.setItem(USERS_KEY, JSON.stringify(users));
  return users;
}

export function saveUsers(users: User[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

// Utilidades para manter integridade ao remover tipos
export function removeTypeEverywhere(typeKey: string) {
  const users = loadUsers().map((u) => ({
    ...u,
    allowedTypes: u.allowedTypes.filter((k) => k !== typeKey),
  }));
  saveUsers(users);
}

// Sanitizador de key (ex.: "Relatórios Mensais" -> "relatorios-mensais")
export function toKey(label: string) {
  return label
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}
