import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import {authService} from '@/services/authService'
import {useTheme} from '@/context/ThemeContext'

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);

  const {isDarkMode} = useTheme()

  const theme = {
    background: isDarkMode ? '#0f172a' : '#f8fafc',
    text: isDarkMode ? '#f1f5f9' : '#1e293b',
    inputBg: isDarkMode ? '#1e293b' : '#fff',
    border: isDarkMode ? '#334155' : '#ddd',
    placeholder: isDarkMode ? '#94a3b8' : '#aaa',
  }

  const handleAuth = async () => {
    if (!email || !password) {
      Alert.alert("Fout", "Vul alle velden in.");
      return;
    }

    try {
      if (isRegistering) {
        await authService.register(email, password);
        Alert.alert("Succes", "Account aangemaakt!");
      } else {
        await authService.login(email, password);
      }
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : "Er is een onbekende fout opgetreden";
      Alert.alert("Authenticatie fout", errorMessage);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={[styles.container, {backgroundColor: theme.background}]}>
      <View style={styles.inner}>
        <Text style={[styles.title, {color: theme.text}]}>{isRegistering ? 'Account maken' : 'Welkom terug'}</Text>

        <TextInput
          style={[styles.input, {backgroundColor: theme.inputBg, borderColor: theme.border, color: theme.text}]}
          placeholder="E-mail"
          placeholderTextColor={theme.placeholder}
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
        />

        <TextInput
          style={[styles.input, {backgroundColor: theme.inputBg, borderColor: theme.border, color: theme.text}]}
          placeholder="Wachtwoord"
          placeholderTextColor={theme.placeholder}
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <TouchableOpacity style={styles.button} onPress={handleAuth}>
          <Text style={styles.buttonText}>{isRegistering ? 'Registreren' : 'Inloggen'}</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setIsRegistering(!isRegistering)}>
          <Text style={styles.switchText}>
            {isRegistering ? 'Heb je al een account? Log in' : 'Nog geen account? Registreer hier'}
          </Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  inner: { flex: 1, justifyContent: 'center', padding: 20 },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 30, textAlign: 'center' },
  input: { borderWidth: 1, borderColor: '#ddd', padding: 15, borderRadius: 10, marginBottom: 15, fontSize: 16 },
  button: { backgroundColor: '#3b82f6', padding: 15, borderRadius: 10, alignItems: 'center', marginTop: 10 },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  switchText: { marginTop: 20, color: '#3b82f6', textAlign: 'center' }
});