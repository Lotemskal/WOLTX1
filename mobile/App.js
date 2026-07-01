import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, SafeAreaView } from 'react-native';

export default function App() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.logoContainer}>
          <Text style={styles.logoText}>wolt</Text>
        </View>
        <Text style={styles.welcomeTitle}>Welcome to Wolt App!</Text>
        <Text style={styles.subtitle}>Exercise 5 Mobile Client Structure Initialized</Text>
        <View style={styles.statusBox}>
          <Text style={styles.statusLabel}>Project Status:</Text>
          <Text style={styles.statusValue}>✓ Structure Created</Text>
          <Text style={styles.statusValue}>✓ Ready for Backend Connection</Text>
        </View>
        <StatusBar style="light" />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#00c2e8', // Wolt blue
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  logoContainer: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    paddingHorizontal: 30,
    paddingVertical: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
    marginBottom: 24,
  },
  logoText: {
    fontSize: 48,
    fontWeight: '900',
    color: '#00c2e8',
    fontStyle: 'italic',
    letterSpacing: -2,
  },
  welcomeTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#e0f7fc',
    textAlign: 'center',
    marginBottom: 32,
  },
  statusBox: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 16,
    padding: 20,
    width: '100%',
    maxWidth: 320,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.25)',
  },
  statusLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 12,
  },
  statusValue: {
    fontSize: 15,
    color: '#ffffff',
    marginBottom: 6,
    fontWeight: '500',
  },
});

