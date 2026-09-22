import { useState, useEffect } from 'react';
import { topics } from '../fixtures/topics';

export function useCatalog() {
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState('');
    const [selected, setSelected] = useState<string[]>([]);

    const [delay, setDelay] = useState('');
    useEffect(() => {
        const timer = setTimeout(() => setDelay(search), 300);
        return () => clearTimeout(timer);
    }, [search]);

    const list = topics.filter((t) => {
        const bySearch = t.title.toLowerCase().includes(delay.toLowerCase());
        const byFilter = filter === '' || t.title.toLowerCase().includes(filter.toLowerCase());
        return bySearch && byFilter
    });

    function toggle(id: string) {
        setSelected((prev) =>
            prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
        );
    }

    return {
        search, setSearch,
        filter, setFilter,
        selected, toggle,
        list,
    };
}