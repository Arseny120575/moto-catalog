import { nanoid } from '@reduxjs/toolkit';
import type { AppDispatch, RootState } from '../../../app/store';
import { started, succeeded, failed } from './favoritesSlice';
import { favoriteDemoService } from '../api/favoriteDemoService';

type Listener = (operationId: string, next: boolean) => void;
const listeners = new Set<Listener>();

export function onFavoriteConfirmed(listener: Listener) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function emitFavoriteConfirmed(operationId: string, next: boolean) {
  listeners.forEach((fn) => fn(operationId, next));
}

export const toggleFavorite =
  (id: string) =>
  async (dispatch: AppDispatch, getState: () => RootState) => {
    const state = getState().favorites;
    if (state.pending[id]) return;

    const next = !state.selected[id];
    const requestId = nanoid();

    dispatch(started({ id, next, requestId }));

    try {
      await favoriteDemoService.set(id, next);
      dispatch(succeeded({ id, requestId }));

      // Звук только после успешного подтверждения и только для добавления
      if (next) {
        emitFavoriteConfirmed(requestId, next);
      }
    } catch (error: any) {
      dispatch(
        failed({
          id,
          requestId,
          message: 'Изменение не подтверждено. Повторите попытку.',
        })
      );
    }
  };