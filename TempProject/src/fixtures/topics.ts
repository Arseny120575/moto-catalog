import { Topic } from '../types/Topic';

export const topics: Topic[] = [
  {
    id: '1',
    title: 'Yamaha MT-07',
    description: 'Легендарный нейкед',
    imageUrl: require ('../assets/pic1.jpg'),
  },
  {
    id: '2',
    title: 'BMW S1000RR',
    description: 'Спортбайк с технологиями MotoGP.',
    imageUrl: require ('../assets/pic2.jpg'),
  },
  {
    id: '3',
    title: 'Honda Africa Twin',
    description: 'Надёжный эндуро для путешествий.',
    imageUrl: require ('../assets/pic3.jpg'),
  },
  {
    id: '4',
    title: 'Kawasaki Ninja 650',
    description: 'Универсальный спорт-турист с комфортной посадкой.',
  },
];