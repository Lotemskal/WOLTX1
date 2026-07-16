export const colors = {
  primary: '#00A6D6',
  primaryPressed: '#008FBA',
  primarySoft: '#E8F7FB',
  background: '#F7F8FA',
  surface: '#FFFFFF',
  text: '#171A1F',
  textMuted: '#667085',
  textSubtle: '#9CA3AF',
  border: '#E5E7EB',
  error: '#D92D20',
  errorSoft: '#FEF3F2',
  success: '#178A55',
  white: '#FFFFFF',
};

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32, xxxl: 40 };
export const radii = { sm: 10, md: 16, lg: 24, pill: 999 };
export const typography = {
  screenTitle: { fontSize: 30, lineHeight: 36, fontWeight: '900', color: colors.text, letterSpacing: -0.7 },
  sectionTitle: { fontSize: 20, lineHeight: 26, fontWeight: '700', color: colors.text },
  body: { fontSize: 16, lineHeight: 22, color: colors.text },
  caption: { fontSize: 13, lineHeight: 18, color: colors.textMuted },
};
export const shadows = {
  card: { shadowColor: '#101828', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 8, elevation: 2 },
  button: { shadowColor: colors.primary, shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.16, shadowRadius: 6, elevation: 2 },
};

export const layout = { screenPadding: spacing.lg, contentMaxWidth: 640, controlHeight: 54 };
