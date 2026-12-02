import React, { useEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import FormField from '../components/FormField';
import { getUsers, saveUsers } from '../services/storage';
import { AppUser, RootStackParamList, UserRole, UserStatus } from '../types';
type Props=NativeStackScreenProps<RootStackParamList,'UserForm'>;
const blank={name:'',email:'',username:'',password:'',role:'Usuário' as UserRole,status:'Ativo' as UserStatus};
export default function UserFormScreen({route,navigation}:Props){
 const [form,setForm]=useState(blank);const [existing,setExisting]=useState<AppUser|null>(null);const [saving,setSaving]=useState(false);
 useEffect(()=>{if(!route.params?.userId)return;getUsers().then(list=>{const found=list.find(u=>u.id===route.params?.userId);if(found){setExisting(found);setForm({...found});}}).catch(()=>Alert.alert('Erro','Não foi possível carregar o usuário.'));},[route.params?.userId]);
 function update<K extends keyof typeof blank>(key:K,value:(typeof blank)[K]){setForm(old=>({...old,[key]:value}));}
 async function handleSave(){
  if(!form.name.trim()||!form.email.trim()||!form.username.trim()||(!existing&&!form.password)){Alert.alert('Campos obrigatórios','Preencha nome, e-mail, usuário e senha.');return;}
  if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(form.email)){Alert.alert('E-mail inválido','Informe um endereço válido.');return;}
  setSaving(true);try{const users=await getUsers();const duplicate=users.find(u=>u.username.toLowerCase()===form.username.trim().toLowerCase()&&u.id!==existing?.id);if(duplicate){Alert.alert('Usuário existente','Já existe esse nome de usuário.');return;}
   const next:AppUser={id:existing?.id??'user-'+Date.now(),name:form.name.trim(),email:form.email.trim(),username:form.username.trim(),password:form.password||existing?.password||'',role:form.role,status:form.status};
   await saveUsers(existing?users.map(u=>u.id===existing.id?next:u):[...users,next]);Alert.alert('Sucesso',existing?'Usuário atualizado.':'Usuário cadastrado.',[{text:'OK',onPress:()=>navigation.goBack()}]);
  }catch{Alert.alert('Erro','Não foi possível salvar o usuário.');}finally{setSaving(false);}
 }
 return <ScrollView contentContainerStyle={s.page} keyboardShouldPersistTaps="handled"><Text style={s.intro}>Informe os dados de acesso e as permissões do usuário.</Text>
 <FormField label="Nome completo *" value={form.name} onChangeText={v=>update('name',v)} placeholder="Nome do usuário" autoCapitalize="words"/>
 <FormField label="E-mail *" value={form.email} onChangeText={v=>update('email',v)} placeholder="email@exemplo.com" keyboardType="email-address"/>
 <FormField label="Nome de usuário *" value={form.username} onChangeText={v=>update('username',v)} placeholder="Login de acesso"/>
 <FormField label={existing?'Nova senha (opcional)':'Senha *'} value={form.password} onChangeText={v=>update('password',v)} placeholder={existing?'Deixe em branco para manter a atual':'Crie uma senha'} secureTextEntry/>
 <Text style={s.label}>Perfil de acesso</Text><View style={s.options}>{(['Usuário','Administrador'] as UserRole[]).map(role=><TouchableOpacity key={role} style={[s.option,form.role===role&&s.selected]} onPress={()=>update('role',role)}><Text style={[s.optionText,form.role===role&&s.selectedText]}>{role}</Text></TouchableOpacity>)}</View>
 <Text style={s.label}>Status</Text><View style={s.options}>{(['Ativo','Inativo'] as UserStatus[]).map(status=><TouchableOpacity key={status} style={[s.option,form.status===status&&s.selected]} onPress={()=>update('status',status)}><Text style={[s.optionText,form.status===status&&s.selectedText]}>{status}</Text></TouchableOpacity>)}</View>
 <TouchableOpacity style={[s.save,saving&&{opacity:.6}]} onPress={handleSave} disabled={saving}><Text style={s.saveText}>{saving?'Salvando...':'Salvar usuário'}</Text></TouchableOpacity>
 </ScrollView>;
}
const s=StyleSheet.create({page:{padding:20,paddingBottom:40},intro:{color:'#778197',fontSize:14,marginBottom:22,lineHeight:20},label:{color:'#344054',fontSize:14,fontWeight:'600',marginBottom:8},options:{flexDirection:'row',gap:10,marginBottom:20},option:{flex:1,backgroundColor:'#FFF',borderWidth:1,borderColor:'#DCE1EA',padding:13,borderRadius:10,alignItems:'center'},selected:{backgroundColor:'#E8EEFF',borderColor:'#3157C8'},optionText:{color:'#667085',fontWeight:'600'},selectedText:{color:'#3157C8'},save:{backgroundColor:'#3157C8',padding:16,borderRadius:11,alignItems:'center',marginTop:8},saveText:{color:'#FFF',fontSize:16,fontWeight:'800'}});
