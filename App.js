import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoadingScreen from './src/screens/LoadingScreen';
import HomeScreen from './src/screens/HomeScreen';
import LocalGameScreen from './src/screens/LocalGameScreen';
import OnlineGameScreen from './src/screens/OnlineGameScreen';
import { COLORS } from './src/theme';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer
      theme={{ colors: { background: COLORS.white, text: COLORS.black } }}
    >
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Loading" component={LoadingScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Local" component={LocalGameScreen} />
        <Stack.Screen name="Online" component={OnlineGameScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
