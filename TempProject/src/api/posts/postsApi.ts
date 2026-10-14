import { requestJson } from '../../shared/api/transportService';
import { parsePost, PostDto } from './postDto';

export const postsApi = {
  async list(make?: string, signal?: AbortSignal): Promise<PostDto[]> {
    const endpoint = make ? `/motorcycles?make=${make}` : '/motorcycles';
    const data = await requestJson(endpoint, { signal });
    if (!Array.isArray(data)) {
      throw new Error('contract_error');
    }
    return data.map(parsePost);
  },
};