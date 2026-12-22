import { useState, useEffect } from 'react';
import { postsApi } from '../api/apiManager';
import { Topic } from '../types/Topic';
import { topics as fixtures } from '../fixtures/topics';

export function useCatalog() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('');
  const [selected, setSelected] = useState<string[]>([]);
  const [topics, setTopics] = useState<Topic[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [useDemo, setUseDemo] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const modelsAmountByMake = 7;

        const yamahaData = await postsApi.list('Yamaha', controller.signal);
        const bmwData = await postsApi.list('BMW', controller.signal);
        const hondaData = await postsApi.list('Honda', controller.signal);
        const kawasakiData = await postsApi.list('Kawasaki', controller.signal);

        const data: any[] = [
          ...yamahaData.slice(0, modelsAmountByMake),
          ...bmwData.slice(0, modelsAmountByMake),
          ...hondaData.slice(0, modelsAmountByMake),
          ...kawasakiData.slice(0, modelsAmountByMake),
        ];

        const mapped: any[] = data.map((m: any, index) => {
          const makeName = m.Make_Name || m.make || 'Unknown';
          const modelName = m.Model_Name || m.model || '';
          const year = m.Year || m.year || '';
          const type = m.Type || m.type || '';
          
          const displacement = m.displacement || '';
          const engine = m.engine || '';
          const power = m.power || '';
          const torque = m.torque || '';
          const weight = m.total_weight || m.dry_weight || '';
          const gearbox = m.gearbox || '';
          const fuel = m.fuel_capacity || '';
          const frontBrakes = m.front_brakes || '';
          const rearBrakes = m.rear_brakes || '';

          return {
            id: String(index),
            title: `${makeName} ${modelName}`.trim(),
            description: `${year} • ${type}`.trim(),
            authorId: makeName,
            
            imageUrl: (() => {                          //просто эксперемент с картинками в карточках 
              const make = makeName.toLowerCase();
              const idx = index % 2; // Чередую 0 и 1

              // РАБОЧИЕ ССЫЛКИ
              const yamahaImgs = [
                'https://avatars.mds.yandex.net/i?id=2b04ee1f47053e96d6613b4587434a7f_l-9866502-images-thumbs&n=13',
                'https://resizer.mail.ru/p/efa9a50d-0d72-506b-b704-b055f6d4431a/AQAB59fQzu_1-mvVsmiyE-RGhmN5Ta5VDv7DgMRQTtYH0BmrfZnBmrZ2Y1Fsz32y_vNb4YfeWPT2SZNrXkeOXsv3dZ8.jpg',
              ];

              const hondaImgs = [
                'https://in-moto.ru/wp-content/uploads/2020/11/2021-Honda-CB1000R-15-scaled-1.jpg',
                'https://avatars.avto.ru/get-autoru-vos/1977683/69b30ea847ca265b190b807502027000/1200x900',
              ];

              const bmwImgs = [
                'https://i.pinimg.com/originals/29/02/52/290252082ab5695d1208c582e9cca18f.jpg',
                'https://semoto.by/wp-content/uploads/2025/06/naklejki-na-motocykle-775.jpg',
              ];

              const kawasakiImgs = [
                'https://avatars.mds.yandex.net/i?id=054dceb8dfe97b851ff50c4d5791827c_l-4904464-images-thumbs&n=13',
                'https://avatars.mds.yandex.net/i?id=7f618d88e8b51be47efa10c5a886a415_l-4611905-images-thumbs&n=13  ',
              ];

              if (make.includes('yamaha')) return yamahaImgs[idx];
              if (make.includes('bmw')) return bmwImgs[idx];
              if (make.includes('honda')) return hondaImgs[idx];
              if (make.includes('kawasaki')) return kawasakiImgs[idx];

              return yamahaImgs[0];
            })(),
            
            specs: [
              year ? `Год выпуска: ${year}` : null,
              type ? `Тип: ${type}` : null,
              engine ? `Двигатель: ${engine}` : null,
              displacement ? `Объем: ${displacement}` : null,
              power ? `Мощность: ${power.split('@')[0].trim()}` : null, 
              torque ? `Крутящий момент: ${torque.split('@')[0].trim()}` : null,
              gearbox ? `КПП: ${gearbox}` : null,
              weight ? `Вес: ${weight.split('(')[0].trim()}` : null, 
              fuel ? `Бак: ${fuel.split('(')[0].trim()}` : null,
              frontBrakes ? `Передние тормоза: ${frontBrakes}` : null,
              rearBrakes ? `Задние тормоза: ${rearBrakes}` : null,
            ].filter(Boolean) as string[], 
          };
        });

        setTopics(mapped);
      } catch (e: any) {
        if (e instanceof Error && e.message === 'cancel') return;
        setError('Не удалось загрузить данные');
      } finally {
        setLoading(false);
      }
    }

    load();
    return () => controller.abort();
  }, []);

  // Правильная логика фильтрации
  const list = topics.filter((t) => {
    const bySearch = t.title.toLowerCase().includes(search.toLowerCase());
    const byFilter = filter === '' || t.title.toLowerCase().includes(filter.toLowerCase());
    return bySearch && byFilter;
  });

  function toggle(id: string) {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }

  function resetAll() {
    setSearch('');
    setFilter('');
    setSelected([]);
  }

  function enableDemo() {
    setTopics(fixtures as any);
    setUseDemo(true);
    setError(null);
  }

  return {
    search, setSearch,
    filter, setFilter,
    selected, toggle,
    list,
    resetAll,
    loading,
    error,
    useDemo,
    enableDemo,
    allTopics: topics
  };
}