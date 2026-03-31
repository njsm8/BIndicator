import React, { useCallback, useEffect, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import * as Font from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import AppNavigator from './src/navigation/AppNavigator';

SplashScreen.preventAutoHideAsync();

export default function App() {
  const [fontsLoaded, setFontsLoaded] = useState(false);

  useEffect(() => {
    async function loadFonts() {
      await Font.loadAsync({
        SpaceMono: require('./assets/fonts/SpaceMono-Regular.ttf'),
        'SpaceMono-Bold': require('./assets/fonts/SpaceMono-Bold.ttf'),
      });
      setFontsLoaded(true);
    }
    loadFonts();
  }, []);

  const onLayoutRootView = useCallback(async () => {
    if (fontsLoaded) {
      await SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <SafeAreaProvider>
      <View style={styles.container} onLayout={onLayoutRootView}>
        <NavigationContainer
          theme={{
            dark: true,
            colors: {
              primary: '#FFD700',
              background: '#1C1C1E',
              card: '#1C1C1E',
              text: '#FFFFFF',
              border: '#333336',
              notification: '#FFD700',
            },
            fonts: {
              regular: { fontFamily: 'SpaceMono', fontWeight: 'normal' },
              medium: { fontFamily: 'SpaceMono', fontWeight: '500' },
              bold: { fontFamily: 'SpaceMono-Bold', fontWeight: 'bold' },
              heavy: { fontFamily: 'SpaceMono-Bold', fontWeight: '900' },
            },
          }}
        >
          <AppNavigator />
        </NavigationContainer>
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1C1C1E',
  },
});
