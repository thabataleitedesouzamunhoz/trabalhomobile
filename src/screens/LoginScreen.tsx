import React, { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import FormField from '../components/FormField';
import { useAuth } from '../context/AuthContext';
export default function LoginScreen() {
  const { signIn, loading } = useAuth();
  const [username, setUsername] = useState(''); const [password, setPassword] = useState('');
  async function login() {
    if (!username.trim() || !password) { Alert.alert('Atenção', 'Informe usuário e senha.'); return; }
    try { if (!await signIn(username, password)) Alert.alert('Acesso não autorizado', 'Confira suas credenciais ou se o usuário está ativo.'); }
    catch { Alert.alert('Erro', 'Não foi possível realizar o login.'); }
  }
  return <KeyboardAvoidingView style={s.page} behavior={Platform.OS === 'ios' ? 'padding' : undefined}><View style={s.card}><View style={s.logo}><Text style={s.logoText}>CA</Text></View><Text style={s.title}>Bem-vindo</Text><Text style={s.subtitle}>Entre para gerenciar os acessos</Text><FormField label="Usuário" value={username} onChangeText={setUsername} placeholder="Digite seu usuário" returnKeyType="next"/><FormField label="Senha" value={password} onChangeText={setPassword} placeholder="Digite sua senha" secureTextEntry onSubmitEditing={login}/><TouchableOpacity style={[s.button, loading && {opacity:.6}]} onPress={login} disabled={loading}><Text style={s.buttonText}>{loading ? 'Entrando...' : 'Entrar'}</Text></TouchableOpacity><Text style={s.hint}>Primeiro acesso: admin / admin123</Text></View></KeyboardAvoidingView>;
}
const s = StyleSheet.create({page:{flex:1,justifyContent:'center',padding:22,backgroundColor:'#F4F6FA'},card:{backgroundColor:'#FFF',borderRadius:20,padding:24,elevation:3},logo:{width:54,height:54,borderRadius:16,backgroundColor:'#E8EEFF',alignItems:'center',justifyContent:'center',marginBottom:20},logoText:{color:'#3157C8',fontWeight:'800',fontSize:19},title:{color:'#172033',fontSize:27,fontWeight:'800'},subtitle:{color:'#778197',fontSize:14,marginTop:6,marginBottom:26},button:{backgroundColor:'#3157C8',padding:15,borderRadius:11,alignItems:'center',marginTop:6},buttonText:{color:'#FFF',fontSize:16,fontWeight:'700'},hint:{color:'#929BAD',fontSize:12,textAlign:'center',marginTop:18}});
