import AsyncStorage from '@react-native-async-storage/async-storage';

export type SoundSettings = {
  soundEnabled: boolean;
};

const KEY = 'rmp-settings:v1';
const DEFAULT: SoundSettings = { soundEnabled: false };

let current: SoundSettings = DEFAULT;
const listeners = new Set<(s: SoundSettings) => void>();

export function getSoundSettings(): SoundSettings {
  return current;
}

export function subscribeSoundSettings(fn: (s: SoundSettings) => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

function notify() {
  listeners.forEach((fn) => fn(current));
}

export async function loadSoundSettings(): Promise<SoundSettings> {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    if (!raw) {
      current = DEFAULT;
    } else {
      const parsed = JSON.parse(raw);
      current =
        typeof parsed?.soundEnabled === 'boolean'
          ? { soundEnabled: parsed.soundEnabled }
          : DEFAULT;
    }
  } catch {
    current = DEFAULT;
  }
  notify();
  return current;
}

export async function writeSoundSettings(settings: SoundSettings): Promise<void> {
  current = settings;
  notify();
  await AsyncStorage.setItem(KEY, JSON.stringify(settings));
}