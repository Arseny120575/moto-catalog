import React, { useCallback, useState } from 'react';
import { SafeAreaView, ScrollView, Text, StyleSheet, View, TouchableOpacity, Image, Alert, Linking } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { takePhoto, pickFromLibrary, deletePhotoFile, resolvePhotoUri } from '../features/cardPlatform/photo';
import { readCardPlatform, updateCardPlatform, type CardPhoto } from '../features/cardPlatform/storage';

const CARD_ID = 'camera';

export default function CameraScreen() {
  const [photos, setPhotos] = useState<CardPhoto[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useFocusEffect(
    useCallback(() => {
      let active = true;
      (async () => {
        try {
          const data = await readCardPlatform(CARD_ID);
          if (active) setPhotos(data.photos ?? []);
        } catch {
          if (active) setPhotos([]);
        }
      })();
      return () => {
        active = false;
      };
    }, [])
  );

  async function appendPhoto(p: { path: string; width?: number; height?: number }) {
    const item: CardPhoto = {
      path: p.path,
      width: p.width,
      height: p.height,
      savedAt: Date.now(),
    };
    const next = [item, ...photos]; // новые сверху
    setPhotos(next);
    await updateCardPlatform(CARD_ID, { photos: next, photo: item });
  }

  async function handleCamera() {
    if (busy) return;
    setBusy(true);
    setError(null);
    try {
      const taken = await takePhoto(CARD_ID);
      if (taken?.path) {
        await appendPhoto(taken);
      }
    } catch (e: any) {
      if (e?.message === 'camera_permission_denied') {
        if (e.canAskAgain === false) {
          Alert.alert(
            'Нет доступа к камере',
            'Разрешите доступ в настройках приложения.',
            [
              { text: 'Отмена', style: 'cancel' },
              { text: 'Открыть настройки', onPress: () => Linking.openSettings() },
            ]
          );
        } else {
          setError('Доступ к камере отклонён. Нажмите ещё раз, чтобы повторить.');
        }
      } else {
        setError(e?.message ?? 'Не удалось сделать фото');
      }
    } finally {
      setBusy(false);
    }
  }

  async function handlePick() {
    if (busy) return;
    setBusy(true);
    setError(null);
    try {
      const picked = await pickFromLibrary(CARD_ID);
      if (picked?.path) {
        await appendPhoto(picked);
      }
    } catch (e: any) {
      setError(e?.message ?? 'Не удалось выбрать фото');
    } finally {
      setBusy(false);
    }
  }

  async function handleDelete(path: string) {
    if (busy) return;
    setBusy(true);
    try {
      await deletePhotoFile(path);
      const next = photos.filter((p) => p.path !== path);
      setPhotos(next);
      await updateCardPlatform(CARD_ID, {
        photos: next,
        photo: next[0] ?? null,
      });
    } finally {
      setBusy(false);
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.hint}>
          Здесь вы можете сделать и сохранить фото своей мото-техники на память.
          Теперь не придётся долго искать в галерее.
        </Text>

        <TouchableOpacity
          style={[styles.button, busy && { opacity: 0.5 }]}
          disabled={busy}
          onPress={handleCamera}
        >
          <Text style={styles.buttonText}>Сделать фото</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.pickButton, busy && { opacity: 0.5 }]}
          disabled={busy}
          onPress={handlePick}
        >
          <Text style={styles.buttonText}>Выбрать фото</Text>
        </TouchableOpacity>

        {error && <Text style={styles.error}>{error}</Text>}

        {photos.length === 0 ? (
          <View style={styles.placeholder}>
            <Text style={styles.placeholderText}>Фото не сделано</Text>
          </View>
        ) : (
          <View style={styles.gallery}>
            {photos.map((p) => (
              <View key={p.path} style={styles.thumbWrap}>
                <Image
                  source={{ uri: resolvePhotoUri(p.path) }}
                  style={styles.thumb}
                  resizeMode="cover"
                />
                <TouchableOpacity
                  style={styles.thumbDelete}
                  disabled={busy}
                  onPress={() => handleDelete(p.path)}
                >
                  <Text style={styles.thumbDeleteText}>✕</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const R = 8;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  content: { paddingHorizontal: 24, paddingTop: 16, paddingBottom: 24 },
  hint: { fontSize: 14, lineHeight: 20, color: '#666', textAlign: 'center', marginBottom: 20 },
  button: { width: '100%', backgroundColor: '#4caf50', padding: 16, borderRadius: R, alignItems: 'center', marginBottom: 12 },
  pickButton: { backgroundColor: '#2196f3' },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  error: { color: '#d32f2f', marginTop: 8, textAlign: 'center' },
  placeholder: { width: '100%', height: 220, borderRadius: R, backgroundColor: '#efefef', alignItems: 'center', justifyContent: 'center', marginTop: 16 },
  placeholderText: { color: '#888' },
  gallery: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 16 },
  thumbWrap: { width: '48%', aspectRatio: 1, borderRadius: R, overflow: 'hidden', backgroundColor: '#ededed' },
  thumb: { width: '100%', height: '100%' },
  thumbDelete: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(0,0,0,0.55)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  thumbDeleteText: { color: '#fff', fontWeight: 'bold', fontSize: 12 },
});