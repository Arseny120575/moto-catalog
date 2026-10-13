import { useState, useEffect } from 'react';
import { apiManager } from '../api/apiManager';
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
        const data = await apiManager.posts.list(controller.signal);
        const mapped: Topic[] = data.map((m, index) => ({
          id: String(index),
          title: `${m.make} ${m.model}`,
          description: `${m.year} • ${m.type} • ${m.power_hp} л.с.`,
          authorId: m.make,
        }));
        setTopics(mapped);
      } catch (e) {
        if (e instanceof Error && e.message === 'cancel') return;
        setError('Не удалось загрузить данные');
      } finally {
        setLoading(false);
      }
    }

    load();
    return () => controller.abort();
  }, []);

  const list = topics.filter((t) => {
    const bySearch = t.title.toLowerCase().includes(search.toLowerCase());
    const byFilter = filter === '' || t.authorId === filter;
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
    setTopics(fixtures);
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
  };
}