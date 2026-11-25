import type { ImageSourcePropType } from 'react-native';

export interface Topic {
  id: string;
  title: string;
  description: string;
  imageUrl?: ImageSourcePropType;
}

export type Topics = Topic[];