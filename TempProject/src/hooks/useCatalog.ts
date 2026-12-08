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
                'https://images.pexels.com/photos/2393835/pexels-photo-2393835.jpeg?auto=compress&cs=tinysrgb&w=800',
                'https://images.pexels.com/photos/1413412/pexels-photo-1413412.jpeg?auto=compress&cs=tinysrgb&w=800'
              ];

              const hondaImgs = [
                'https://images.pexels.com/photos/2116475/pexels-photo-2116475.jpeg?auto=compress&cs=tinysrgb&w=800',
                'https://images.pexels.com/photos/1119796/pexels-photo-1119796.jpeg?auto=compress&cs=tinysrgb&w=800'
              ];

              const bmwImgs = [
                'https://images.pexels.com/photos/1413412/pexels-photo-1413412.jpeg?auto=compress&cs=tinysrgb&w=800', // Ссылка от Yamaha
                'https://images.pexels.com/photos/2393835/pexels-photo-2393835.jpeg?auto=compress&cs=tinysrgb&w=800'
              ];

              const kawasakiImgs = [
                'https://images.pexels.com/photos/1119796/pexels-photo-1119796.jpeg?auto=compress&cs=tinysrgb&w=800', // Ссылка от Honda
                'https://images.pexels.com/photos/2116475/pexels-photo-2116475.jpeg?auto=compress&cs=tinysrgb&w=800'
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

  // ИСПРАВЛЕНО: правильная логика фильтрации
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