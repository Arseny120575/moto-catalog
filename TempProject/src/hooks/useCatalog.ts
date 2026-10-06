import { useState } from 'react';
import { topics } from '../fixtures/topics';

export function useCatalog() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('');
  const [selected, setSelected] = useState<string[]>([]);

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
  }

  return {
    search, setSearch,
    filter, setFilter,
    selected, toggle,
    list,
    resetAll,
  };
}