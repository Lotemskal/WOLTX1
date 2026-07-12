export const colors = {
  primary: '#00A6D6',
  primaryPressed: '#008FBA',
  primarySoft: '#E8F7FB',
  background: '#F5F7F9',
  surface: '#FFFFFF',
  text: '#202125',
  textMuted: '#6B7280',
  textSubtle: '#9CA3AF',
  border: '#E5E7EB',
  error: '#D92D20',
  errorSoft: '#FEF3F2',
  success: '#178A55',
  white: '#FFFFFF',
};

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32, xxxl: 40 };
export const radii = { sm: 10, md: 14, lg: 20, pill: 999 };
export const typography = {
  screenTitle: { fontSize: 30, lineHeight: 36, fontWeight: '800', color: colors.text },
  sectionTitle: { fontSize: 20, lineHeight: 26, fontWeight: '700', color: colors.text },
  body: { fontSize: 16, lineHeight: 22, color: colors.text },
  caption: { fontSize: 13, lineHeight: 18, color: colors.textMuted },
};
export const shadows = {
  card: { shadowColor: '#17202A', shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.08, shadowRadius: 10, elevation: 3 },
  button: { shadowColor: colors.primary, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 7, elevation: 3 },
};

export const layout = { screenPadding: spacing.lg, contentMaxWidth: 640, controlHeight: 54 };
