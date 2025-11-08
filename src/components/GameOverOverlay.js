import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS } from '../theme';

export default function GameOverOverlay({ result, onPlayAgain }) {
  return (
    <View style={styles.overlay}>
      <View style={styles.card}>
        <Text style={styles.title}>GAME OVER</Text>
        <Text style={styles.resultText}>{result}</Text>

        <TouchableOpacity style={styles.button} onPress={onPlayAgain}>
          <Text style={styles.buttonText}>PLAY AGAIN</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(255,255,255,0.95)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    width: 260,
    padding: 20,
    borderWidth: 2,
    borderColor: COLORS.black,
    backgroundColor: COLORS.white,
    alignItems: 'center',
  },
  title: {
    color: COLORS.black,
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  resultText: {
    color: COLORS.black,
    fontSize: 18,
    marginBottom: 20,
  },
  button: {
    backgroundColor: COLORS.black,
    paddingVertical: 10,
    paddingHorizontal: 30,
  },
  buttonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
});
