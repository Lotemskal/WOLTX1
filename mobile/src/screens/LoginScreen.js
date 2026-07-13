import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet, Text, View } from 'react-native';
import { AppButton, AppInput, ErrorMessage, Screen } from '../components/ui';
import { useAuth } from '../context/AuthContext';
import { usePreferences } from '../context/PreferencesContext';
import { loginUser } from '../services/api';
import { colors, spacing, typography } from '../theme';

export default function LoginScreen({ navigation }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const { accent } = usePreferences();

  const handleLogin = async () => {
    const newErrors = {};
    if (!username.trim()) {
      newErrors.username = 'Username is required.';
    }
    if (!password) {
      newErrors.password = 'Password is required.';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setSubmitError('Please fix the errors below.');
      return;
    }

    setLoading(true);
    setSubmitError('');
    setErrors({});
    try {
      const response = await loginUser(username.trim(), password);
      login(response);
    } catch (err) {
      setSubmitError(err.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleUsernameChange = (text) => {
    setUsername(text);
    if (errors.username) {
      setErrors((prev) => ({ ...prev, username: undefined }));
    }
    setSubmitError('');
  };

  const handlePasswordChange = (text) => {
    setPassword(text);
    if (errors.password) {
      setErrors((prev) => ({ ...prev, password: undefined }));
    }
    setSubmitError('');
  };

  return (
    <Screen style={styles.safe}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : undefined} 
        style={styles.container}
      >
        <View style={styles.brand}>
          <View style={[styles.logo, { backgroundColor: accent }]}>
            <Text style={styles.logoText}>W</Text>
          </View>
          <Text style={styles.title}>Welcome back</Text>
          <Text style={styles.subtitle}>Log in with an existing account to continue.</Text>
        </View>

        <ErrorMessage message={submitError} />

        <AppInput 
          label="Username" 
          placeholder="Your username" 
          value={username} 
          onChangeText={handleUsernameChange} 
          error={errors.username}
          autoCapitalize="none" 
          autoComplete="username" 
        />
        <AppInput 
          label="Password" 
          placeholder="Your password" 
          secureTextEntry 
          value={password} 
          onChangeText={handlePasswordChange} 
          error={errors.password}
          autoComplete="password" 
        />
        <AppButton 
          title="Log in" 
          loading={loading} 
          onPress={handleLogin} 
        />
        <AppButton 
          title="Create an account" 
          variant="secondary" 
          onPress={() => navigation.navigate('Register')} 
          style={styles.secondary} 
        />
      </KeyboardAvoidingView>
    </Screen>
  );
}

const styles = StyleSheet.create({ 
  safe: { backgroundColor: colors.surface }, 
  container: { flex: 1, justifyContent: 'center' }, 
  brand: { alignItems: 'center', marginBottom: spacing.xxl }, 
  logo: { width: 64, height: 64, borderRadius: 20, alignItems: 'center', justifyContent: 'center', marginBottom: spacing.lg }, 
  logoText: { color: colors.white, fontSize: 34, fontWeight: '900', fontStyle: 'italic' }, 
  title: { ...typography.screenTitle, marginBottom: spacing.sm }, 
  subtitle: { ...typography.body, color: colors.textMuted, textAlign: 'center', maxWidth: 310 }, 
  secondary: { marginTop: spacing.md } 
});
