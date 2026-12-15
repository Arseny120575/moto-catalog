import * as ImagePicker from 'expo-image-picker';
import { File, Directory, Paths } from 'expo-file-system';

export type PickedPhoto = {
  path: string;
  width?: number;
  height?: number;
};

function makeFileName(cardId: string) {
  const safe = String(cardId).replace(/[^a-zA-Z0-9_-]/g, '_');
  return `card_${safe}_${Date.now()}.jpg`;
}

function photosDir() {
  return new Directory(Paths.document, 'card-photos');
}

async function ensureDir() {
  const dir = photosDir();
  if (!dir.exists) {
    dir.create({ intermediates: true });
  }
  return dir;
}

async function copyToDocuments(cardId: string, uri: string): Promise<PickedPhoto> {
  const dir = await ensureDir();
  const fileName = makeFileName(cardId);
  const dest = new File(dir, fileName);

  const source = new File(uri);
  source.copy(dest);

  return { path: `card-photos/${fileName}` };
}

export function resolvePhotoUri(relativePath: string): string {
  return new File(Paths.document, relativePath).uri;
}

export async function pickFromLibrary(cardId: string): Promise<PickedPhoto | null> {
  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ['images'],
    allowsMultipleSelection: false,
    quality: 0.8,
  });

  if (result.canceled) return null;

  const asset = result.assets[0];
  if (!asset) return null;

  const saved = await copyToDocuments(cardId, asset.uri);
  saved.width = asset.width;
  saved.height = asset.height;
  return saved;
}

export async function takePhoto(cardId: string): Promise<PickedPhoto | null> {
  const current = await ImagePicker.getCameraPermissionsAsync();

  let permission = current;
  if (!current.granted && current.canAskAgain) {
    permission = await ImagePicker.requestCameraPermissionsAsync();
  }

  if (!permission.granted) {
    const err: any = new Error('camera_permission_denied');
    err.canAskAgain = permission.canAskAgain;
    throw err;
  }

  const result = await ImagePicker.launchCameraAsync({
    mediaTypes: ['images'],
    quality: 0.8,
  });

  if (result.canceled) return null;

  const asset = result.assets[0];
  if (!asset) return null;

  const saved = await copyToDocuments(cardId, asset.uri);
  saved.width = asset.width;
  saved.height = asset.height;
  return saved;
}

export async function deletePhotoFile(relativePath: string): Promise<void> {
  try {
    const file = new File(Paths.document, relativePath);
    if (file.exists) {
      file.delete();
    }
  } catch {
    // игнорируем, если файла уже нет
  }
}