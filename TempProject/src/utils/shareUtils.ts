// src/utils/shareUtils.ts
import { Share, Alert } from 'react-native';

export const shareMotorcycle = async (topic: any) => {
  try {
    const link = `exp+tempproject://motorcycle/${topic.id}`;
    const message = `Посмотри, какой крутой мотоцикл: ${topic.title}!\n${link}`;

    await Share.share({
      message: message,
      title: `Мотоцикл: ${topic.title}`,
    });
  } catch (error: any) {
    Alert.alert('Ошибка', 'Не удалось поделиться карточкой.');
    console.error(error.message);
  }
};