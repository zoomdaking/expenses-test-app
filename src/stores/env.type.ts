import AsyncStorage from '@react-native-async-storage/async-storage';

export interface Env {
  asyncStorage: typeof AsyncStorage;
}
