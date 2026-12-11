'use client';

import { useContext } from 'react';
import { usePaginationContext } from '@ark-ui/react';

import { PaginationDisabledContext } from './PaginationDisabledContext';

export function usePagination(groupSize = 10) {
  const { page, totalPages } = usePaginationContext();
  const disabled = useContext(PaginationDisabledContext);
  const size = Number.isSafeInteger(groupSize) && groupSize > 0 ? groupSize : 10;
  const start = Math.floor((page - 1) / size) * size + 1;
  const length = Math.min(size, totalPages - start + 1);
  const pages = Array.from({ length }, (_, index) => start + index);

  return { pages, page, totalPages, disabled };
}
