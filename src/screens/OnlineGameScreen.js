import React, { useState, useEffect, useRef } from 'react';
import { View, TextInput, Button, Text, StyleSheet, Alert } from 'react-native';
import database from '@react-native-firebase/database';
import ChessBoard from '../components/ChessBoard';
import { COLORS } from '../theme';
import { Chess } from 'chess.js'; // ✅ correct import

export default function OnlineGameScreen() {
  const [gameId, setGameId] = useState('');
  const [joined, setJoined] = useState(false);
  const [fen, setFen] = useState(null);
  const gameRef = useRef(new Chess());

  // ♟ Listen for FEN, moves, and nextRoom updates
  useEffect(() => {
    if (!joined || !gameId) return;

    const fenRef = database().ref(`games/${gameId}/fen`);
    const moveRef = database().ref(`games/${gameId}/moves`);
    const nextRef = database().ref(`games/${gameId}/nextRoom`);

    // Load current FEN if available
    fenRef.once('value').then(snapshot => {
      const savedFen = snapshot.val();
      if (savedFen) {
        try {
          gameRef.current.load(savedFen);
          setFen(savedFen);
        } catch {
          console.warn('Invalid FEN in Firebase');
        }
      }
    });

    // Move listener
    const moveListener = snap => {
      const data = snap.val();
      if (data?.fen) setFen(data.fen);
    };
    moveRef.on('child_added', moveListener);

    // Next room listener
    const nextListener = snap => {
      const newRoom = snap.val();
      if (newRoom) {
        console.log(`➡️ Auto-joining new room: ${newRoom}`);
        setGameId(newRoom);
        setJoined(true);
        setFen(null);
        nextRef.off('value', nextListener);
      }
    };
    nextRef.on('value', nextListener);

    // Cleanup listeners
    return () => {
      moveRef.off('child_added', moveListener);
      nextRef.off('value', nextListener);
    };
  }, [joined, gameId]);

  // ♟ Send move, cleanup, and new game creation
  const sendMove = async (data) => {
    if (data.deleteGame) {
      await database()
        .ref(`games/${gameId}`)
        .remove()
        .then(() => console.log(`✅ Game ${gameId} deleted after finish`))
        .catch(err => console.error('Error deleting game:', err));
      return;
    }

    if (data.newGame) {
      const newRoom = `room_${Math.floor(Math.random() * 10000)}`;
      await database()
        .ref(`games/${newRoom}`)
        .set({
          fen: data.fen,
          createdAt: Date.now(),
        });

      await database().ref(`games/${gameId}/nextRoom`).set(newRoom);

      Alert.alert('♟ New Match Starting', `Auto-joining room: ${newRoom}`);
      setGameId(newRoom);
      setFen(data.fen);
      setJoined(true);
      return;
    }

    const { move, fen } = data;
    await database().ref(`games/${gameId}/moves`).push({ move, fen });
    await database().ref(`games/${gameId}/fen`).set(fen);
  };

  // 🕹 Room join/create screen
  if (!joined) {
    return (
      <View style={styles.center}>
        <Text style={styles.title}>Join or Create Room</Text>

        <TextInput
          value={gameId}
          onChangeText={setGameId}
          placeholder="Room ID (e.g. room_1234)"
          placeholderTextColor={COLORS.black}
          style={styles.input}
        />

        <Button
          title="Join"
          color={COLORS.black}
          onPress={() => {
            if (!gameId.trim()) {
              Alert.alert('Enter a valid Room ID!');
              return;
            }
            setJoined(true);
          }}
        />

        <View style={{ marginTop: 20 }}>
          <Button
            title="Create New Game"
            color={COLORS.black}
            onPress={async () => {
              const newRoom = `room_${Math.floor(Math.random() * 10000)}`;
              const startFen = new Chess().fen();

              await database().ref(`games/${newRoom}`).set({
                fen: startFen,
                createdAt: Date.now(),
              });

              Alert.alert('♟ New Room Created', `Room ID: ${newRoom}`);
              setGameId(newRoom);
              setFen(startFen);
              setJoined(true);
            }}
          />
        </View>
      </View>
    );
  }

  // ♟ Main game board
  return (
    <View style={styles.container}>
      <Text style={styles.roomLabel}>Room: {gameId}</Text>
      <ChessBoard online currentFen={fen} onMove={sendMove} />
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { color: COLORS.black, marginBottom: 12, fontSize: 18 },
  input: {
    borderWidth: 1,
    borderColor: COLORS.black,
    color: COLORS.black,
    width: 220,
    marginBottom: 16,
    padding: 8,
    textAlign: 'center',
  },
  roomLabel: {
    color: COLORS.black,
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },
});
