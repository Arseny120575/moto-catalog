import { createSelector } from '@reduxjs/toolkit';

interface FavoritesState {
    selected: Record<string, boolean>;
    pending: Record<string, boolean>;
    error: Record<string, string | null>;
}

const selectFavorites = <T>(state: T): FavoritesState => (state as any).favorites;

export const selectSelected = createSelector(
    [selectFavorites],
    (favorites) => favorites.selected
);

export const selectFavoritedIds = createSelector(
    [selectSelected],
    (selected) => Object.keys(selected).filter((id) => selected[id] === true)
);

export const selectIsFavorite = createSelector(
    [selectFavorites, (_: unknown, id: string) => id],
    (favorites, id) => !!favorites.selected[id]
);

export const selectPending = createSelector(
    [selectFavorites, (_: unknown, id: string) => id],
    (favorites, id) => favorites.pending[id] || false
);

export const selectError = createSelector(
    [selectFavorites, (_: unknown, id: string) => id],
    (favorites, id) => favorites.error[id] || null
);



// ../../../app/store';