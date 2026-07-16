import React from 'react';
import { Image, Pressable, StyleSheet, Text, View, Switch } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppButton, Screen } from '../components/ui';
import { useAuth } from '../context/AuthContext';
import { ACCENTS, usePreferences } from '../context/PreferencesContext';
import { colors, radii, shadows, spacing, typography } from '../theme';

export default function ProfileScreen() {
  const { user, logout } = useAuth();
  const { accent, setAccent, managementMode, setManagementMode } = usePreferences();

  return (
    <Screen>
      <Text style={styles.title}>My profile</Text>
      <View style={styles.profileCard}>
        {user?.image ? (
          <Image source={{ uri: user.image }} style={styles.avatar} />
        ) : (
          <View style={[styles.avatar, styles.fallback, { backgroundColor: `${accent}20` }]}>
            <Text style={[styles.initial, { color: accent }]}>
              {(user?.fullName || user?.username || 'U')[0].toUpperCase()}
            </Text>
          </View>
        )}
        <Text style={styles.name}>{user?.fullName || user?.username}</Text>
        <Text style={styles.username}>@{user?.username}</Text>
        <View style={styles.detail}>
          <Ionicons name="location-outline" size={19} color={colors.textMuted} />
          <Text style={styles.detailText}>{user?.address}</Text>
        </View>
        <View style={styles.detail}>
          <Ionicons name="call-outline" size={19} color={colors.textMuted} />
          <Text style={styles.detailText}>{user?.phone}</Text>
        </View>
        {user?.isAdmin ? (
          <View style={[styles.detail, styles.managementRow]}>
            <Ionicons name="settings-outline" size={19} color={colors.textMuted} />
            <Text style={styles.detailText}>Management Mode (Admin)</Text>
            <Switch
              value={managementMode}
              onValueChange={setManagementMode}
              trackColor={{ false: colors.border, true: accent }}
              thumbColor={colors.white}
            />
          </View>
        ) : null}
      </View>
      <Text style={styles.sectionTitle}>Choose your app color</Text>
      <Text style={styles.helper}>Pick the accent that feels most like you.</Text>
      <View style={styles.palette}>
        {ACCENTS.map((option) => (
          <Pressable
            key={option.value}
            accessibilityRole="button"
            accessibilityLabel={option.name}
            onPress={() => setAccent(option.value)}
            style={[
              styles.swatch,
              { backgroundColor: option.value },
              accent === option.value && styles.selected,
            ]}
          >
            {accent === option.value ? (
              <Ionicons name="checkmark" size={22} color={colors.white} />
            ) : null}
          </Pressable>
        ))}
      </View>
      <AppButton title="Log out" variant="danger" onPress={logout} style={styles.logout} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { ...typography.screenTitle, marginVertical: spacing.lg },
  profileCard: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    padding: spacing.xl,
    ...shadows.card,
  },
  avatar: { width: 104, height: 104, borderRadius: 52 },
  fallback: { alignItems: 'center', justifyContent: 'center' },
  initial: { fontSize: 40, fontWeight: '900' },
  name: { ...typography.sectionTitle, marginTop: spacing.lg },
  username: {
    ...typography.body,
    color: colors.textMuted,
    marginTop: spacing.xs,
    marginBottom: spacing.lg,
  },
  detail: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    alignSelf: 'stretch',
    paddingVertical: spacing.sm,
  },
  managementRow: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
    marginTop: spacing.md,
    paddingTop: spacing.md,
  },
  detailText: { ...typography.body, color: colors.textMuted, flex: 1 },
  sectionTitle: { ...typography.sectionTitle, marginTop: spacing.xxl },
  helper: { ...typography.caption, marginTop: spacing.xs },
  palette: { flexDirection: 'row', gap: spacing.md, marginTop: spacing.lg },
  swatch: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selected: {
    borderWidth: 4,
    borderColor: colors.text,
    transform: [{ scale: 1.08 }],
  },
  logout: { marginTop: 'auto', marginBottom: spacing.lg },
});
