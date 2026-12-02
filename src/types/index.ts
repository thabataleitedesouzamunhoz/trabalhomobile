export type UserRole = 'Administrador' | 'Usuário';
export type UserStatus = 'Ativo' | 'Inativo';

export interface AppUser {
  id: string;
  name: string;
  email: string;
  username: string;
  password: string;
  role: UserRole;
  status: UserStatus;
}

export type RootStackParamList = {
  Login: undefined;
  UserList: undefined;
  UserForm: { userId?: string } | undefined;
};