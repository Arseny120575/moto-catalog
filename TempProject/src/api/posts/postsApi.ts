import { requestJson } from '../../shared/api/transportService';
import { parsePost, PostDto } from './postDto';

export const postsApi = {
  async list(signal?: AbortSignal): Promise<PostDto[]> {
    const data = await requestJson('/motorcycles?make=Yamaha', { signal });
    if (!Array.isArray(data)) {
      throw new Error('contract_error');
    }
    return data.map(parsePost);
  },
};