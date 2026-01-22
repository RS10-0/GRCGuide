import { useState } from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function App() {
  const [works, setWorks] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🚀 GRCGuide Initialized</Text>
      <Text style={styles.status}>
        Environment: {works ? "✅ FULLY FUNCTIONAL" : "🛠️ TESTING REQUIRED"}
      </Text>
      
      <TouchableOpacity 
        style={styles.button} 
        onPress={() => {
          setWorks(true);
          Alert.alert("Success", "The App, State, and Native APIs are working!");
        }}
      >
        <Text style={styles.buttonText}>TAP TO TEST SYSTEM</Text>
      </TouchableOpacity>

      <Text style={styles.hint}>If you see this on your phone, you are ready to push to GitHub.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 10 },
  status: { fontSize: 18, marginBottom: 30, color: '#333' },
  button: { backgroundColor: '#007AFF', padding: 20, borderRadius: 15 },
  buttonText: { color: '#white', fontWeight: 'bold', fontSize: 16 },
  hint: { marginTop: 40, fontSize: 12, color: '#aaa', textAlign: 'center' }
});