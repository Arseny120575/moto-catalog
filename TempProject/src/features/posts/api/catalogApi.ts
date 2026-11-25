// src/features/posts/api/catalogApi.ts

import { createApi, fakeBaseQuery } from '@reduxjs/toolkit/query/react';
import type { Topics } from '../../../types/Topic';

type ApiError = { message: string };

export const catalogApi = createApi({
  reducerPath: 'catalogApi',
  baseQuery: fakeBaseQuery<ApiError>(),
  endpoints: (build) => ({
    getTopics: build.query<Topics, void>({
      async queryFn(_arg, { signal }) {
        try {
          const { topics } = await import('../../../fixtures/topics');
          
          return { data: topics };
        } catch (error) {
          console.error('Ошибка загрузки каталога:', error);
          return {
            error: { message: 'Не удалось загрузить каталог' },
          };
        }
      },
    }),
  }),
});

export const { useGetTopicsQuery } = catalogApi;








//   ../../../types/Topic