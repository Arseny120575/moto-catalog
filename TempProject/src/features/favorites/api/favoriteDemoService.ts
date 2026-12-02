let failNextId: string | null = null;

export const favoriteDemoService = {
  failNext(id: string) {
    failNextId = id;
  },
  async set(id: string, next: boolean): Promise<void> {
    const shouldFail = failNextId === id;
    if (shouldFail) failNextId = null;
    
    // Исправленная строка: обернули resolve в стрелочную функцию
    await new Promise<void>(resolve => setTimeout(() => resolve(), 700));
    
    if (shouldFail) throw new Error("Учебная ошибка сервиса");
  }
};