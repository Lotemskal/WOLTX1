import React, { useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, layout, radii, shadows, spacing, typography } from '../theme';
import { usePreferences } from '../context/PreferencesContext';

export function Screen({ children, style, contentStyle }) {
  return <SafeAreaView style={[styles.safeArea, style]}><View style={[styles.screen, contentStyle]}>{children}</View></SafeAreaView>;
}

export function AppButton({ title, onPress, variant = 'primary', disabled = false, loading = false, style, accessibilityLabel }) {
  const { accent } = usePreferences();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel || title}
      disabled={disabled || loading}
      onPress={onPress}
      style={({ pressed }) => [styles.button, styles[`${variant}Button`], variant === 'primary' && { backgroundColor: accent, shadowColor: accent }, pressed && styles[`${variant}Pressed`], (disabled || loading) && styles.disabled, style]}
    >
      {loading ? <ActivityIndicator color={variant === 'primary' ? colors.white : accent} /> : <Text style={[styles.buttonText, styles[`${variant}Text`], variant === 'secondary' && { color: accent }]}>{title}</Text>}
    </Pressable>
  );
}

export function AppInput({ label, error, style, inputStyle, ...props }) {
  const [focused, setFocused] = useState(false);
  const { accent } = usePreferences();
  return (
    <View style={[styles.field, style]}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <TextInput
        placeholderTextColor={colors.textSubtle}
        {...props}
        onFocus={(event) => { setFocused(true); props.onFocus?.(event); }}
        onBlur={(event) => { setFocused(false); props.onBlur?.(event); }}
        style={[styles.input, focused && styles.inputFocused, focused && { borderColor: accent }, error && styles.inputError, inputStyle]}
      />
      {error ? <ErrorMessage message={error} compact /> : null}
    </View>
  );
}

export function ErrorMessage({ message, compact = false }) {
  if (!message) return null;
  return <View accessibilityRole="alert" style={[styles.errorBox, compact && styles.errorCompact]}><Text style={styles.errorIcon}>!</Text><Text style={styles.errorText}>{message}</Text></View>;
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  screen: { flex: 1, width: '100%', maxWidth: layout.contentMaxWidth, alignSelf: 'center', paddingHorizontal: layout.screenPadding, paddingTop: spacing.md },
  button: { minHeight: layout.controlHeight, borderRadius: radii.md, paddingHorizontal: spacing.xl, alignItems: 'center', justifyContent: 'center', flexDirection: 'row' },
  primaryButton: { backgroundColor: colors.primary, ...shadows.button }, primaryPressed: { backgroundColor: colors.primaryPressed },
  secondaryButton: { backgroundColor: colors.primarySoft }, secondaryPressed: { opacity: 0.75 },
  dangerButton: { backgroundColor: colors.errorSoft }, dangerPressed: { opacity: 0.75 },
  buttonText: { fontSize: 16, fontWeight: '700' }, primaryText: { color: colors.white }, secondaryText: { color: colors.primaryPressed }, dangerText: { color: colors.error },
  disabled: { opacity: 0.5 }, field: { marginBottom: spacing.lg }, label: { fontSize: 14, fontWeight: '600', color: colors.text, marginBottom: spacing.sm },
  input: { minHeight: layout.controlHeight, borderWidth: 1, borderColor: colors.border, borderRadius: radii.md, paddingHorizontal: spacing.lg, backgroundColor: colors.surface, color: colors.text, fontSize: 16 },
  inputFocused: { borderColor: colors.primary, borderWidth: 2 }, inputError: { borderColor: colors.error },
  errorBox: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, borderRadius: radii.sm, padding: spacing.md, backgroundColor: colors.errorSoft, marginBottom: spacing.lg },
  errorCompact: { backgroundColor: 'transparent', paddingHorizontal: 0, paddingVertical: spacing.sm, marginBottom: 0 },
  errorIcon: { width: 18, height: 18, borderRadius: 9, textAlign: 'center', color: colors.white, backgroundColor: colors.error, fontSize: 12, fontWeight: '800' },
  errorText: { ...typography.caption, color: colors.error, flex: 1, fontWeight: '600' },
});
