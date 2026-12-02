import React from 'react';
import { StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';
export default function FormField({ label, ...props }: TextInputProps & { label: string }) {
  return <View style={styles.wrap}><Text style={styles.label}>{label}</Text><TextInput placeholderTextColor="#929BAD" style={styles.input} autoCapitalize="none" {...props} /></View>;
}
const styles = StyleSheet.create({ wrap: { marginBottom: 16 }, label: { color: '#344054', fontSize: 14, fontWeight: '600', marginBottom: 7 }, input: { backgroundColor: '#FFFFFF', borderColor: '#DCE1EA', borderWidth: 1, borderRadius: 11, paddingHorizontal: 14, paddingVertical: 13, color: '#172033', fontSize: 15 } });
