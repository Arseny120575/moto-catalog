const BASE_URL = "https://api.api-ninjas.com/v1/";
const API_KEY = "pFy983j9JYPkstnPpUrPglvuTlD9ZcZdEvTlpyvm";

export async function requestJson(
  path: string,
  options?: { signal?: AbortSignal }
): Promise<unknown> {
  const url = BASE_URL + path;
  const controller = new AbortController();
  const signal = options?.signal;

  if (signal) {
    if (signal.aborted) {
      throw new Error('cancel');
    }
    signal.addEventListener('abort', () => controller.abort());
  }

  const timer = setTimeout(() => controller.abort(), 10000);

  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'X-Api-Key': API_KEY,
        'Accept': 'application/json',
      },
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`http_error:${response.status}`);
    }

    return await response.json();
  } catch (e) {
    console.log('NETWORK_ERROR:', e);
    throw e;
  } finally {
    clearTimeout(timer);
  }
}