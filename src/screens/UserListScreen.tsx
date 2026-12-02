import React, { useCallback, useState } from 'react';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Alert, FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { getUsers } from '../services/storage';
import { AppUser, RootStackParamList } from '../types';
type Nav = NativeStackNavigationProp<RootStackParamList, 'UserList'>;
export default function UserListScreen() {
 const navigation=useNavigation<Nav>(); const {currentUser,signOut}=useAuth(); const [users,setUsers]=useState<AppUser[]>([]); const [search,setSearch]=useState('');
 const load=useCallback(async()=>{try{setUsers(await getUsers());}catch{Alert.alert('Erro','Não foi possível carregar os usuários.');}},[]);
 useFocusEffect(useCallback(()=>{load();},[load]));
 const filtered=users.filter(u=>[u.name,u.email,u.username].some(v=>v.toLowerCase().includes(search.toLowerCase())));
 return <View style={s.page}><View style={s.welcome}><View style={{flex:1}}><Text style={s.hello}>Olá, {currentUser?.name}</Text><Text style={s.caption}>Gerencie os usuários do sistema</Text></View><TouchableOpacity onPress={signOut}><Text style={s.logout}>Sair</Text></TouchableOpacity></View>
 <View style={s.summary}><Text style={s.number}>{users.length}</Text><Text style={s.summaryLabel}>usuários cadastrados</Text></View>
 <TextInput style={s.search} value={search} onChangeText={setSearch} placeholder="Buscar por nome, e-mail ou usuário..." placeholderTextColor="#929BAD"/>
 <TouchableOpacity style={s.add} onPress={()=>navigation.navigate('UserForm',undefined)}><Text style={s.addText}>＋  Cadastrar usuário</Text></TouchableOpacity>
 <FlatList data={filtered} keyExtractor={u=>u.id} contentContainerStyle={{paddingBottom:28}} ListEmptyComponent={<Text style={s.empty}>Nenhum usuário encontrado.</Text>} renderItem={({item})=><TouchableOpacity style={s.card} onPress={()=>navigation.navigate('UserForm',{userId:item.id})}><View style={s.avatar}><Text style={s.avatarText}>{item.name.trim().charAt(0).toUpperCase()}</Text></View><View style={{flex:1}}><Text style={s.name}>{item.name}</Text><Text style={s.meta}>{item.username} · {item.role}</Text><Text style={s.email}>{item.email}</Text></View><View style={[s.status,item.status==='Ativo'?s.active:s.inactive]}><Text style={{fontSize:11,fontWeight:'700',color:item.status==='Ativo'?'#18834B':'#B54747'}}>{item.status}</Text></View></TouchableOpacity>}/>
 </View>;
}
const s=StyleSheet.create({page:{flex:1,paddingHorizontal:18,paddingTop:16},welcome:{flexDirection:'row',alignItems:'center',marginBottom:18},hello:{color:'#172033',fontSize:20,fontWeight:'800'},caption:{color:'#778197',marginTop:3,fontSize:13},logout:{color:'#3157C8',fontWeight:'700',padding:8},summary:{backgroundColor:'#3157C8',borderRadius:15,padding:17,marginBottom:16},number:{color:'#FFF',fontSize:28,fontWeight:'800'},summaryLabel:{color:'#E4EAFF',marginTop:1},search:{backgroundColor:'#FFF',borderColor:'#DCE1EA',borderWidth:1,borderRadius:11,padding:13,marginBottom:12,color:'#172033'},add:{backgroundColor:'#E8EEFF',padding:14,borderRadius:11,alignItems:'center',marginBottom:14},addText:{color:'#3157C8',fontWeight:'800',fontSize:15},card:{flexDirection:'row',alignItems:'center',backgroundColor:'#FFF',borderRadius:14,padding:14,marginBottom:10,gap:11},avatar:{width:42,height:42,borderRadius:14,backgroundColor:'#EEF1F7',alignItems:'center',justifyContent:'center'},avatarText:{color:'#3157C8',fontSize:17,fontWeight:'800'},name:{color:'#172033',fontWeight:'700',fontSize:14},meta:{color:'#778197',fontSize:12,marginTop:3},email:{color:'#929BAD',fontSize:12,marginTop:2},status:{borderRadius:20,paddingHorizontal:9,paddingVertical:5},active:{backgroundColor:'#E5F7ED'},inactive:{backgroundColor:'#FDECEC'},empty:{textAlign:'center',color:'#929BAD',padding:28}});
