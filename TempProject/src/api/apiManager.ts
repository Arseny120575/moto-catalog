import { requestJson } from "../shared/api/transportService";
import type { Topic } from "../types/Topic";

export const postsApi = {
  async list(make?: string, signal?: AbortSignal): Promise<Topic[]> {
    // Запрос к NHTSA
    const endpoint = `/GetMakesForVehicleType/motorcycle?format=json`;
    const response = await requestJson(endpoint, { signal });
    
    if (!response || !Array.isArray(response.Results)) {
      throw new Error("contract_error");
    }

    return response.Results.map((item: any) => ({
      id: String(item.MakeId),
      title: item.MakeName,
      description: "Марка мотоцикла (NHTSA)",
      imageUrl: undefined, 
    }));
  },
};