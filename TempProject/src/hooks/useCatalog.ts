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
            
            imageUrl: (() => {
              const make = makeName.toLowerCase();
              if (make.includes('yamaha')) return 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=150&h=150&fit=crop';
              if (make.includes('bmw')) return 'https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?w=150&h=150&fit=crop';
              if (make.includes('honda')) return 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=150&h=150&fit=crop';
              if (make.includes('kawasaki')) return 'https://images.unsplash.com/photo-1558980664-10ea31037b78?w=150&h=150&fit=crop';
              return 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=150&h=150&fit=crop';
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