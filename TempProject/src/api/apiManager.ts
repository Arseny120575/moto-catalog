import { requestJson } from "../shared/api/transportService";
import { parsePost, PostDto } from "./posts/postDto";

export const postsApi = {
  async list(make?: string, signal?: AbortSignal): Promise<PostDto[]> {
    const makeParam = (make || "kawasaki").toLowerCase();
    const endpoint = `/motorcycles?make=${makeParam}`;

    const data = await requestJson(endpoint, { signal });
    if (!Array.isArray(data)) {
      throw new Error("contract_error");
    }
    return data.map(parsePost);
  },

  async getById(id: string): Promise<PostDto> {
    const data = await requestJson(`/motorcycles?id=${id}`);
    if (!Array.isArray(data) || data.length === 0) {
      throw new Error("http_error:404");
    }
    return parsePost(data[0]);
  },
};