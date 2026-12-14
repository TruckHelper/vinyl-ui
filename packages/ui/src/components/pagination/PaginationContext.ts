'use client';

import { createContext, useContext } from 'react';

export const PaginationDisabledContext = createContext(false);

export function usePaginationDisabled(disabled?: boolean) {
  return useContext(PaginationDisabledContext) || disabled || undefined;
}
