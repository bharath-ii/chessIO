import React from 'react';
import { View, StyleSheet } from 'react-native';
import ChessBoard from '../components/ChessBoard';
import { COLORS } from '../theme';

export default function LocalGameScreen() {
  return (
    <View style={styles.container}>
      <ChessBoard />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
