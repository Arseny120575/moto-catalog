import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "../../../app/store";

const selectSelected = (s: RootState) => s.favorites.selected;

export const selectFavoriteIds = createSelector(
  [selectSelected],
  (selected) => Object.keys(selected).filter(id => selected[id] === true)
);

export const selectFavoriteCount = createSelector(
  [selectFavoriteIds],
  (ids) => ids.length
);

export const selectIsFavorite = (s: RootState, id: string) => 
  s.favorites.selected[id] === true;



// ../../../app/store';