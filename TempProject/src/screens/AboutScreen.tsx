import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Switch, TouchableOpacity } from 'react-native';
import { getSoundSettings, loadSoundSettings, writeSoundSettings, subscribeSoundSettings } from '../features/sound/settings';
import { useFavoriteSound } from '../features/sound/useFavoriteSound';

export default function AboutScreen() {
  const [soundEnabled, setSoundEnabled] = useState(getSoundSettings().soundEnabled);
  const [ready, setReady] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    const off = subscribeSoundSettings((s) => setSoundEnabled(s.soundEnabled));
    loadSoundSettings().finally(() => setReady(true));
    return off;
  }, []);

  const { playOnce } = useFavoriteSound(soundEnabled);

  async function toggleSound(value: boolean) {
    setMessage(null);
    try {
      await writeSoundSettings({ soundEnabled: value });
    } catch {
      setMessage('Не удалось сохранить настройку звука.');
    }
  }

  async function testSound() {
    setMessage(null);
    await playOnce(`test-${Date.now()}`);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.text}>MotoGuide - справочник мотоциклов.</Text>
      <Text style={styles.text}>Источник: API Ninjas.</Text>

      <View style={styles.soundBlock}>
        <View style={styles.row}>
          <Text style={styles.text}>Звуковые эффекты</Text>
          <Switch value={soundEnabled} onValueChange={toggleSound} disabled={!ready} />
        </View>

        <TouchableOpacity
          style={[styles.testButton, (!soundEnabled || !ready) && { opacity: 0.5 }]}
          onPress={testSound}
          disabled={!soundEnabled || !ready}
        >
          <Text style={styles.testButtonText}>Проверить звук</Text>
        </TouchableOpacity>

        {message && <Text style={styles.message}>{message}</Text>}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, backgroundColor: '#f5f5f5' },
  text: { fontSize: 16, color: '#333', marginBottom: 8 },
  soundBlock: { marginTop: 24 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 },
  testButton: { backgroundColor: '#2196F3', padding: 14, borderRadius: 8, alignItems: 'center' },
  testButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  message: { marginTop: 12, color: '#d32f2f', textAlign: 'center' },
});
