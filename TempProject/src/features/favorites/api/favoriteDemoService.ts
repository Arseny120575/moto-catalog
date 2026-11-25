// src/features/favorites/api/favoriteDemoService.ts

type FailMap = Map<string, boolean>;

class FavoriteDemoService {
  private failMap: FailMap = new Map();

  async set(id: string, next: boolean): Promise<void> {
    const shouldFail = this.failMap.get(id);
    if (shouldFail) {
      this.failMap.delete(id); // сбрасываем флаг после первой попытки
    }

    await new Promise<void>((resolve: () => void) => {
  setTimeout(() => resolve(), 700);
});

    if (shouldFail) {
      throw new Error('Изменение не подтверждено сервисом.');
    }
    return;
  }

  failNext(id: string): void {
    this.failMap.set(id, true);
  }
}

export const favoriteDemoService = new FavoriteDemoService();