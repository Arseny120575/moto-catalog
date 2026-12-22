import AsyncStorage from '@react-native-async-storage/async-storage';

export type CardPhoto = {
  path: string;
  width?: number;
  height?: number;
  savedAt: number;
};

export type CardLocation = {
  latitude: number;
  longitude: number;
  accuracy?: number | null;
  timestamp: number;
};

export type CardReminder = {
  notificationId: string;
  scheduledAt: number;
};

export type CardPlatformData = {
  version: 1;
  cardId: string;
  photo?: CardPhoto | null;
  photos?: CardPhoto[];
  location?: CardLocation | null;
  reminder?: CardReminder | null;
};

const KEY_PREFIX = 'card-platform:v1:';

function key(cardId: string) {
  return `${KEY_PREFIX}${cardId}`;
}

export async function readCardPlatform(cardId: string): Promise<CardPlatformData> {
  const raw = await AsyncStorage.getItem(key(cardId));
  if (!raw) {
    return { version: 1, cardId };
  }
  try {
    const parsed = JSON.parse(raw) as CardPlatformData;
    if (parsed.version !== 1 || parsed.cardId !== cardId) {
      throw new Error('invalid_record');
    }
    return parsed;
  } catch {
    throw new Error('corrupted_record');
  }
}

export async function updateCardPlatform(
  cardId: string,
  patch: Partial<Omit<CardPlatformData, 'version' | 'cardId'>>
): Promise<CardPlatformData> {
  const current = await readCardPlatform(cardId);
  const next: CardPlatformData = {
    ...current,
    ...patch,
    version: 1,
    cardId,
  };
  await AsyncStorage.setItem(key(cardId), JSON.stringify(next));
  return next;
}