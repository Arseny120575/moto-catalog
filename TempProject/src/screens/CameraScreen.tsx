import React, { useState } from 'react';
import { SafeAreaView, ScrollView, Text, StyleSheet, View, TouchableOpacity, Image, Alert, Linking } from 'react-native';
import { takePhoto, pickFromLibrary, deletePhotoFile, resolvePhotoUri } from '../features/cardPlatform/photo';

export default function CameraScreen() {
  const [photoPath, setPhotoPath] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleCamera() {
    if (busy) return;
    setBusy(true);
    setError(null);
    try {
      const taken = await takePhoto('camera');
      if (taken?.path) setPhotoPath(taken.path);
    } catch (e: any) {
      if (e?.message === 'camera_permission_denied') {
        if (e.canAskAgain === false) {
          Alert.alert('Нет доступа к камере', 'Разрешите доступ в настройках приложения.', [
            { text: 'Отмена', style: 'cancel' },
            { text: 'Открыть настройки', onPress: () => Linking.openSettings() },
          ]);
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
      const picked = await pickFromLibrary('camera');
      if (picked?.path) setPhotoPath(picked.path);
    } catch (e: any) {
      setError(e?.message ?? 'Не удалось выбрать фото');
    } finally {
      setBusy(false);
    }
  }

  async function handleDelete() {
    if (!photoPath || busy) return;
    setBusy(true);
    try {
      await deletePhotoFile(photoPath);
      setPhotoPath(null);
    } finally {
      setBusy(false);
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
    contentContainerStyle={styles.content}>
        <Text style={styles.hint}>
          Здесь вы можете сделать и сохранить фото своей мото-техники на память.
          Теперь не придётся долго искать в галерее.
        </Text>

        <TouchableOpacity style={[styles.button, busy && { opacity: 0.5 }]} disabled={busy} onPress={handleCamera}>
          <Text style={styles.buttonText}>Сделать фото</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.button, styles.pickButton, busy && { opacity: 0.5 }]} disabled={busy} onPress={handlePick}>
          <Text style={styles.buttonText}>Выбрать фото</Text>
        </TouchableOpacity>

        {photoPath && (
          <TouchableOpacity style={[styles.button, styles.deleteButton, busy && { opacity: 0.5 }]} disabled={busy} onPress={handleDelete}>
            <Text style={styles.buttonText}>Удалить</Text>
          </TouchableOpacity>
        )}

        {error && <Text style={styles.error}>{error}</Text>}

        {photoPath ? (
          <>
          <Image source={{ uri: resolvePhotoUri(photoPath) }} style={styles.preview} resizeMode="cover" />
          <Image source={{ uri: resolvePhotoUri(photoPath) }} style={styles.preview} resizeMode="cover" />
          <Image source={{ uri: resolvePhotoUri(photoPath) }} style={styles.preview} resizeMode="cover" />
          </>
        ) : (
          <View style={styles.placeholder}><Text style={styles.placeholderText}>Фото не сделано</Text></View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const R = 8;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  content: { paddingHorizontal: 24, paddingTop: 16 },
  hint: { fontSize: 14, lineHeight: 20, color: '#666', textAlign: 'center', marginBottom: 20 },

  button: { width: '100%', backgroundColor: '#4caf50', padding: 16, borderRadius: R, alignItems: 'center', marginBottom: 12 },
  pickButton: { backgroundColor: '#2196f3' },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  deleteButton: { backgroundColor: '#e53935' },
  error: { color: '#d32f2f', marginTop: 8, textAlign: 'center' },

  preview: { width: '100%', height: 220, borderRadius: R, backgroundColor: '#e0e0e0', marginTop: 16 },
  placeholder: { width: '100%', height: 220, borderRadius: R, backgroundColor: '#f0f0f0', alignItems: 'center', justifyContent: 'center', marginTop: 16 },
  placeholderText: { color: '#888' },
});