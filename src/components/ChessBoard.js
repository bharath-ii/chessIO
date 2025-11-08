import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { COLORS } from '../theme';
import { Chess } from 'chess.js';

export default function ChessBoard({ online = false, onMove, currentFen }) {
  const [game] = useState(() => new Chess());
  const [selected, setSelected] = useState(null);
  const [board, setBoard] = useState(game.board());
  const [turn, setTurn] = useState('w');

  // ♟ Sync remote FEN updates from Firebase
  useEffect(() => {
    if (online && currentFen) {
      try {
        game.load(currentFen);
        setBoard([...game.board()]);
        setTurn(game.turn());
      } catch (e) {
        console.warn('Bad FEN load:', e);
      }
    }
  }, [online, currentFen, game]);

  // ♟ Handle opponent move listener
  useEffect(() => {
    if (!online || !onMove) return;

    const unsub = onMove(move => {
      try {
        game.move(move);
        setBoard([...game.board()]);
        setTurn(game.turn());
      } catch (err) {
        console.warn('Invalid remote move:', err);
      }
    });

    return () => unsub && unsub();
  }, [onMove, online, game]);

  const clickSquare = (r, c) => {
    const file = 'abcdefgh'[c];
    const rank = 8 - r;
    const square = `${file}${rank}`;
    const piece = board[r][c];

    if (!selected) {
      if (piece && piece.color === turn) setSelected(square);
      return;
    }

    const move = { from: selected, to: square, promotion: 'q' };
    const result = game.move(move);

    if (result) {
      setBoard([...game.board()]);
      setTurn(game.turn());
      setSelected(null);

      if (online && onMove) {
        onMove({ move: result, fen: game.fen() });
      }

      if (game.in_checkmate()) {
        Alert.alert('Checkmate', `${turn === 'w' ? 'White' : 'Black'} wins!`);
        if (online && onMove) {
          setTimeout(() => onMove({ deleteGame: true }), 5000);
        }
      } else if (game.in_draw()) {
        Alert.alert('Draw', 'The game is a draw!');
        if (online && onMove) {
          setTimeout(() => onMove({ deleteGame: true }), 5000);
        }
      } else if (game.in_check()) {
        Alert.alert('Check', `${game.turn() === 'w' ? 'White' : 'Black'} is in check!`);
      }
    } else {
      Alert.alert('Illegal move', 'That move is not allowed.');
      setSelected(null);
    }
  };

  const getSymbol = piece => {
    if (!piece) return '';
    const map = {
      p: ['♙', '♟'],
      r: ['♖', '♜'],
      n: ['♘', '♞'],
      b: ['♗', '♝'],
      q: ['♕', '♛'],
      k: ['♔', '♚'],
    };
    return map[piece.type][piece.color === 'w' ? 0 : 1];
  };

  return (
    <View style={styles.wrap}>
      {board.map((row, r) => (
        <View key={r} style={styles.row}>
          {row.map((cell, c) => {
            const whiteCell = (r + c) % 2 === 0;
            const bg = whiteCell ? COLORS.white : COLORS.black;
            const fg = whiteCell ? COLORS.black : COLORS.white;
            const isSelected = selected === `${'abcdefgh'[c]}${8 - r}`;

            return (
              <TouchableOpacity
                key={c}
                style={[
                  styles.cell,
                  {
                    backgroundColor: bg,
                    borderWidth: isSelected ? 2 : 0,
                    borderColor: COLORS.black,
                  },
                ]}
                onPress={() => clickSquare(r, c)}
              >
                {cell && (
                  <Text style={[styles.piece, { color: fg }]}>
                    {getSymbol(cell)}
                  </Text>
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      ))}
      <Text style={styles.turnText}>
        {turn === 'w' ? 'White to move' : 'Black to move'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  row: {
    flexDirection: 'row',
  },
  cell: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  piece: {
    fontSize: 20,
  },
  turnText: {
    color: COLORS.black,
    marginTop: 10,
  },
});
