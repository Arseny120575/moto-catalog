import { useAudioPlayer } from 'expo-audio';
import AsyncStorage from '@react-native-async-storage/async-storage';

const SETTINGS_KEY = 'rmp-settings:v1';

export function useFavoriteSound() {
  const player = useAudioPlayer(require('../assets/audio/favorite-added.mp3'));

  const playFavoriteSound = async () => {
    try {
      const raw = await AsyncStorage.getItem(SETTINGS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed?.soundEnabled === false) {
          return;
        }
      } else {
        return;
      }

      await player.seekTo(0);
      player.play();
    } catch {
    }
  };

  return { playFavoriteSound };
}