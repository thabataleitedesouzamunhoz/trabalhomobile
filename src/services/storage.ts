import AsyncStorage from '@react-native-async-storage/async-storage';
import { AppUser } from '../types';

const KEY = '@controle-acesso/users';
const initialUsers: AppUser[] = [{ id: 'admin-inicial', name: 'Administrador', email: 'admin@local.com', username: 'admin', password: 'admin123', role: 'Administrador', status: 'Ativo' }];

export async function getUsers(): Promise<AppUser[]> {
  const raw = await AsyncStorage.getItem(KEY);
  if (raw) {
    try { return JSON.parse(raw) as AppUser[]; }
    catch { await AsyncStorage.removeItem(KEY); }
  }
  await AsyncStorage.setItem(KEY, JSON.stringify(initialUsers));
  return initialUsers;
}
export async function saveUsers(users: AppUser[]): Promise<void> {
  await AsyncStorage.setItem(KEY, JSON.stringify(users));
}
export async function authenticate(username: string, password: string): Promise<AppUser | null> {
  const users = await getUsers();
  return users.find(u => u.username.toLowerCase() === username.trim().toLowerCase() && u.password === password && u.status === 'Ativo') ?? null;
}
