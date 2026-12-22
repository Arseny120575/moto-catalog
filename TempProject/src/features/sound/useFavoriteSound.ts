import { useCallback, useEffect, useRef } from 'react';
import { useAudioPlayer } from 'expo-audio';
import { AppState } from 'react-native';

export function useFavoriteSound(enabled: boolean) {
  const player = useAudioPlayer(
    require('../../assets/audio/favorite-added.mp3')
  );
  const lastPlayedId = useRef<string | null>(null);
  const appActive = useRef(AppState.currentState === 'active');

  useEffect(() => {
    const sub = AppState.addEventListener('change', (s) => {
      appActive.current = s === 'active';
    });
    return () => sub.remove();
  }, []);

  const playOnce = useCallback(
    async (operationId: string) => {
      if (!enabled || !appActive.current) return;
      if (lastPlayedId.current === operationId) return;
      lastPlayedId.current = operationId;
      try {
        await player.seekTo(0);
        player.play();
      } catch {
      }
    },
    [enabled, player]
  );

  return { playOnce };
}