import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { AuthProvider, useAuth } from './src/context/AuthContext';
import LoginScreen from './src/screens/LoginScreen';
import UserListScreen from './src/screens/UserListScreen';
import UserFormScreen from './src/screens/UserFormScreen';
import { RootStackParamList } from './src/types';

const Stack = createNativeStackNavigator<RootStackParamList>();

function RootNavigator() {
  const { currentUser } = useAuth();
  return (
    <NavigationContainer>
      <StatusBar style="dark" />
      <Stack.Navigator screenOptions={{
        headerStyle: { backgroundColor: '#FFFFFF' },
        headerTintColor: '#172033',
        headerTitleStyle: { fontWeight: '700' },
        contentStyle: { backgroundColor: '#F4F6FA' },
        headerShadowVisible: false
      }}>
        {!currentUser ? (
          <Stack.Screen name="Login" component={LoginScreen} options={{ title: 'Controle de Acesso', headerShown: false }} />
        ) : (
          <>
            <Stack.Screen name="UserList" component={UserListScreen} options={{ title: 'Usuários', headerBackVisible: false }} />
            <Stack.Screen name="UserForm" component={UserFormScreen} options={({ route }) => ({ title: route.params?.userId ? 'Editar usuário' : 'Novo usuário' })} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  return <AuthProvider><RootNavigator /></AuthProvider>;
}