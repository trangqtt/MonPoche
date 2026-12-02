import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title} accessibilityRole="header">MonPoche</Text>
      <Text style={styles.subtitle}>Chuyến đi và chia nợ</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f3ed',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    gap: 8,
  },
  title: {
    color: '#2e694e',
    fontSize: 32,
    fontWeight: '800',
  },
  subtitle: {
    color: '#242d29',
    fontSize: 18,
    textAlign: 'center',
  },
});
