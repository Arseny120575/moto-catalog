import { createApi, fakeBaseQuery } from "@reduxjs/toolkit/query/react";
import { apiManager } from '../../../api/apiManager';
import type { Topic } from "../types/topic"; 

type ApiError = { message: string };

export const catalogApi = createApi({
  reducerPath: "catalogApi",
  baseQuery: fakeBaseQuery<ApiError>(),
  endpoints: (build) => ({
    getTopics: build.query<Topic[], void>({
      async queryFn(_arg, { signal }) {
        try {
          const data = await apiManager.posts.list({ signal }); 
          return { data };
        } catch {
          return { error: { message: "Не удалось загрузить каталог" } };
        }
      },
    }),
  }),
});

export const { useGetTopicsQuery } = catalogApi;