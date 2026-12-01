import { createApi, fakeBaseQuery } from "@reduxjs/toolkit/query/react";
import { postsApi } from "../../../api/posts/postsApi"; 
import type { Topic } from "../../../types/Topic";

type ApiError = { message: string };

export const catalogApi = createApi({
  reducerPath: "catalogApi",
  baseQuery: fakeBaseQuery<ApiError>(),
  endpoints: (build) => ({
    getTopics: build.query<Topic[], void>({
      async queryFn(_arg, { signal }) {
        try {
          const data = await postsApi.list("", signal);
          return { data: data as unknown as Topic[] };
        } catch (error: any) {
          return { error: { message: error.message || "Не удалось загрузить каталог" } };
        }
      },
    }),
  }),
});

export const { useGetTopicsQuery } = catalogApi;






//   ../../../types/Topic