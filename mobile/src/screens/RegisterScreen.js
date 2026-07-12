import React, { useState } from 'react';
import { Alert, Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { AppButton, AppInput, ErrorMessage, Screen } from '../components/ui';
import { registerUser } from '../services/api';
import { spacing, typography, colors } from '../theme';

const EMPTY_FORM = {
  username: '',
  password: '',
  confirmPassword: '',
  fullName: '',
  phone: '',
  address: '',
  image: '',
};

export function validateRegistration(form) {
  const errors = {};

  if (!form.username.trim()) errors.username = 'Username is required.';
  if (!form.fullName.trim()) errors.fullName = 'Full name is required.';
  if (!form.phone.trim()) errors.phone = 'Phone number is required.';
  else if (!/^\d{10}$/.test(form.phone.trim())) errors.phone = 'Phone number must contain exactly 10 digits.';
  if (!form.address.trim()) errors.address = 'Delivery address is required.';

  if (!form.password) {
    errors.password = 'Password is required.';
  } else if (form.password.length < 8 || !/[a-zA-Z]/.test(form.password) || !/\d/.test(form.password)) {
    errors.password = 'Use at least 8 characters with at least one letter and one number.';
  }

  if (!form.confirmPassword) errors.confirmPassword = 'Please confirm your password.';
  else if (form.confirmPassword !== form.password) errors.confirmPassword = 'Passwords do not match.';

  return errors;
}

export default function RegisterScreen({ navigation }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [imageMessage, setImageMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const update = (key) => (value) => {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
    setSubmitError('');
  };

  const openImagePicker = async (source) => {
    setSubmitError('');
    setImageMessage('');
    try {
      const permission = source === 'camera'
        ? await ImagePicker.requestCameraPermissionsAsync()
        : await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permission.granted) {
        setSubmitError(`${source === 'camera' ? 'Camera' : 'Photo library'} permission is required to choose a profile photo.`);
        return;
      }

      const options = { mediaTypes: ['images'], allowsEditing: true, aspect: [1, 1], quality: 0.55, base64: true };
      const result = source === 'camera'
        ? await ImagePicker.launchCameraAsync(options)
        : await ImagePicker.launchImageLibraryAsync(options);

      if (result.canceled) {
        setImageMessage('Image selection was cancelled.');
        return;
      }

      const asset = result.assets?.[0];
      if (!asset?.base64) throw new Error('The selected image could not be read.');

      update('image')(`data:${asset.mimeType || 'image/jpeg'};base64,${asset.base64}`);
      setImageMessage('Profile photo selected. Tap the preview to replace it.');
    } catch (error) {
      setSubmitError(error.message || 'Could not select the image. Please try again.');
    }
  };

  const removeImage = () => {
    update('image')('');
    setImageMessage('Profile photo removed.');
  };

  const chooseImage = () => Alert.alert(
    'Profile photo',
    'Choose where to get your photo.',
    [
      { text: 'Camera', onPress: () => openImagePicker('camera') },
      { text: 'Photo library', onPress: () => openImagePicker('library') },
      { text: 'Cancel', style: 'cancel' },
    ],
  );

  const register = async () => {
    const validationErrors = validateRegistration(form);
    if (Object.keys(validationErrors).length) {
      setErrors(validationErrors);
      setSubmitError('Please fix the fields marked below.');
      return;
    }

    setLoading(true);
    setSubmitError('');
    try {
      const { confirmPassword, ...user } = form;
      await registerUser({
        ...user,
        username: user.username.trim(),
        fullName: user.fullName.trim(),
        phone: user.phone.trim(),
        address: user.address.trim(),
      });
      Alert.alert(
        'Account created',
        'Registration was successful. You can now log in with your new account.',
        [{ text: 'Log in', onPress: () => navigation.navigate('Login') }],
      );
    } catch (error) {
      setSubmitError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Create your account</Text>
        <Text style={styles.subtitle}>Enter your profile and delivery details.</Text>

        <Pressable accessibilityRole="button" accessibilityLabel={form.image ? 'Replace profile photo' : 'Choose profile photo'} onPress={chooseImage} style={styles.photoButton}>
          {form.image
            ? <Image source={{ uri: form.image }} style={styles.photo} />
            : <View style={styles.placeholder}><Ionicons name="person" size={42} color={colors.primary} /></View>}
          <View style={styles.camera}><Ionicons name="camera" size={18} color={colors.white} /></View>
        </Pressable>
        <Text style={styles.photoHint}>{form.image ? 'Tap photo to replace it' : 'Choose profile photo (optional)'}</Text>
        {form.image ? <AppButton title="Remove photo" variant="secondary" onPress={removeImage} style={styles.removePhoto} /> : null}
        {imageMessage ? <Text accessibilityLiveRegion="polite" style={styles.imageMessage}>{imageMessage}</Text> : null}

        <ErrorMessage message={submitError} />
        <AppInput label="Username" value={form.username} onChangeText={update('username')} error={errors.username} autoCapitalize="none" autoComplete="username" />
        <AppInput label="Password" value={form.password} onChangeText={update('password')} error={errors.password} secureTextEntry autoComplete="new-password" />
        <AppInput label="Confirm password" value={form.confirmPassword} onChangeText={update('confirmPassword')} error={errors.confirmPassword} secureTextEntry autoComplete="new-password" />
        <AppInput label="Full name" value={form.fullName} onChangeText={update('fullName')} error={errors.fullName} autoComplete="name" />
        <AppInput label="Phone number" value={form.phone} onChangeText={update('phone')} error={errors.phone} keyboardType="phone-pad" autoComplete="tel" />
        <AppInput label="Delivery address" value={form.address} onChangeText={update('address')} error={errors.address} autoComplete="street-address" />
        <AppButton title="Create account" loading={loading} onPress={register} />
        <AppButton title="Back to log in" variant="secondary" onPress={() => navigation.navigate('Login')} style={styles.secondary} />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: spacing.xl, paddingBottom: spacing.xxl },
  title: { ...typography.screenTitle, marginBottom: spacing.sm },
  subtitle: { ...typography.body, color: colors.textMuted, marginBottom: spacing.xl },
  photoButton: { alignSelf: 'center', marginBottom: spacing.sm },
  photo: { width: 96, height: 96, borderRadius: 48 },
  placeholder: { width: 96, height: 96, borderRadius: 48, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center' },
  camera: { position: 'absolute', right: 0, bottom: 0, width: 32, height: 32, borderRadius: 16, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center', borderWidth: 3, borderColor: colors.surface },
  photoHint: { textAlign: 'center', color: colors.primary, fontWeight: '700', marginBottom: spacing.xl },
  removePhoto: { alignSelf: 'center', minHeight: 42, marginTop: -spacing.md, marginBottom: spacing.md },
  imageMessage: { ...typography.caption, color: colors.success, textAlign: 'center', marginBottom: spacing.lg },
  secondary: { marginTop: spacing.md },
});
