import { apiManager } from '../../../api/apiManager';
import type { Topic } from '../../../types/Topic';

export const fetchTopicsList = async ({ signal }: { signal?: AbortSignal }) => {
    try {
        const data = await apiManager.posts.list({ signal });
        
        return { data };
    } catch (error: any) {
        return { error: { message: 'Не удалось загрузить каталог' } };
    }
};