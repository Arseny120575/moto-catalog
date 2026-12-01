import { postsApi } from "../../../api/apiManager";

export const fetchPosts = async (signal?: AbortSignal) => {
  try {
    const data = await postsApi.list("", signal);
    return { data };
  } catch (error: any) {
    return { error: { message: error.message || "Не удалось загрузить каталог" } };
  }
};