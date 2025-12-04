import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import { containerTheme } from '@constants/theme';
import { StoreProvider } from '@store/StoreProvider';
import { enableScreens } from 'react-native-screens';
import { StatusBar } from 'expo-status-bar';
import Navigation from '@navigation/index';
import styles from '@styles/app';

enableScreens();

export default function App() {
  return (
    <StoreProvider>
      <GestureHandlerRootView style={styles.root}>
        <SafeAreaProvider style={styles.root}>
          <SafeAreaView style={styles.root}>
            <StatusBar backgroundColor="#060503" style="light" />
            <NavigationContainer theme={containerTheme}>
              <Navigation />
            </NavigationContainer>
          </SafeAreaView>
        </SafeAreaProvider>
      </GestureHandlerRootView>
    </StoreProvider>
  );
}
