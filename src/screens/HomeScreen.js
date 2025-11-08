import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS } from '../theme';

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>B W Chess</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Local')}
      >
        <Text style={styles.buttonText}>2 Players (Local)</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Online')}
      >
        <Text style={styles.buttonText}>2 Players (Online)</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white, alignItems: 'center', justifyContent: 'center' },
  title: { color: COLORS.black, fontSize: 28, fontWeight: 'bold', marginBottom: 40 },
  button: { backgroundColor: COLORS.black, padding: 14, width: 220, marginVertical: 10, alignItems: 'center' },
  buttonText: { color: COLORS.white, fontWeight: '600' },
});
